import type { VercelRequest, VercelResponse } from "@vercel/node";
import { escapeMarkdown, sendTelegramMessage, getSofiaDateTime } from "./_lib/telegram.js";
import { getNextCounter } from "./_lib/counters.js";
import { isRateLimited } from "./_lib/rate-limit.js";

function isValidPhone(phone: string): boolean {
  const re = /^[+\s()0-9-]+$/;
  return re.test(phone) && phone.trim().length >= 5;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ success: false, error: `Method ${req.method} not allowed` });
  }

  // Rate Limiting Check
  if (isRateLimited(req, "pickup-order")) {
    return res.status(429).json({
      success: false,
      error: "Too many requests. Please wait before submitting again.",
    });
  }

  try {
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!chatId) {
      return res.status(500).json({ success: false, error: "Missing Telegram credentials" });
    }

    let body = req.body;
    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    const { name, phone, pickupDate, pickupTime, orderedItems, notes } = body;

    // Validate inputs
    if (!name || !phone || !pickupDate || !pickupTime || !orderedItems) {
      return res.status(400).json({ success: false, error: "Validation failed: Missing required fields" });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ success: false, error: "Validation failed: Invalid phone number" });
    }

    // Get sequential counter and Sofia datetime received
    const counter = getNextCounter("pickupOrder");
    const { dateStr: dateReceived, timeStr: timeReceived } = getSofiaDateTime();

    const cleanId = counter.startsWith('#') ? counter.slice(1) : counter;

    // Format premium Markdown Telegram notification
    const formattedMessage = `📌 *New Booking:* \`#${escapeMarkdown(cleanId)}\`

📅 *Date:* ${escapeMarkdown(pickupDate)}
🕒 *Time:* ${escapeMarkdown(pickupTime)}

👤 *Customer:* ${escapeMarkdown(name)}

📞 *Phone:* \`${escapeMarkdown(phone)}\`

📍 *Service Type:* Pickup Order

📝 *Details:*
🛒 Ordered Items:
${escapeMarkdown(orderedItems)}

💬 Notes: _${escapeMarkdown(notes || "None")}_

----------------------------------------
🤖 *Barbara Café System*
----------------------------------------`;

    const sent = await sendTelegramMessage(chatId, formattedMessage);
    if (!sent) {
      return res.status(502).json({ success: false, error: "Failed to send notification to Telegram." });
    }

    return res.status(201).json({
      success: true,
      message: "Pickup order submitted successfully",
      id: counter,
    });
  } catch (error: any) {
    console.error("[Pickup Order API Error]", error);
    return res.status(500).json({ success: false, error: "Internal server error." });
  }
}
