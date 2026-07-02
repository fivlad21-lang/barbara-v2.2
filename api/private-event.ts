import type { VercelRequest, VercelResponse } from "@vercel/node";
import { escapeMarkdown, sendTelegramMessage, getSofiaDateTime } from "./_lib/telegram.js";
import { getNextCounter } from "./_lib/counters.js";
import { isRateLimited } from "./_lib/rate-limit.js";

function isValidPhone(phone: string): boolean {
  const re = /^[+\s()0-9-]+$/;
  return re.test(phone) && phone.trim().length >= 5;
}

function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ success: false, error: `Method ${req.method} not allowed` });
  }

  // Rate Limiting Check
  if (isRateLimited(req, "private-event")) {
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

    const { name, phone, email, eventDate, guests, eventType, requirements } = body;

    // Validate inputs
    if (!name || !phone || !email || !eventDate || !guests || !eventType) {
      return res.status(400).json({ success: false, error: "Validation failed: Missing required fields" });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ success: false, error: "Validation failed: Invalid phone number" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, error: "Validation failed: Invalid email address" });
    }

    const guestsNum = Number(guests);
    if (isNaN(guestsNum) || guestsNum <= 0) {
      return res.status(400).json({ success: false, error: "Validation failed: Guests count must be a positive integer" });
    }

    // Get sequential counter and Sofia datetime received
    const counter = getNextCounter("privateEvent");
    const { dateStr: dateReceived, timeStr: timeReceived } = getSofiaDateTime();

    const cleanId = counter.startsWith('#') ? counter.slice(1) : counter;

    // Format premium Markdown Telegram notification
    const formattedMessage = `📌 *New Booking:* \`#${escapeMarkdown(cleanId)}\`

📅 *Date:* ${escapeMarkdown(eventDate)}
🕒 *Time:* N/A

👤 *Customer:* ${escapeMarkdown(name)}

📞 *Phone:* \`${escapeMarkdown(phone)}\`
✉️ *Email:* \`${escapeMarkdown(email)}\`

📍 *Service Type:* Private Event Request

📝 *Details:*
👥 Guests: \`${guestsNum} people\`
🎈 Event Type: ${escapeMarkdown(eventType)}
💬 Special Requirements: _${escapeMarkdown(requirements || "None")}_

----------------------------------------
🤖 *Barbara Café System*
----------------------------------------`;

    const sent = await sendTelegramMessage(chatId, formattedMessage);
    if (!sent) {
      return res.status(502).json({ success: false, error: "Failed to send notification to Telegram." });
    }

    return res.status(201).json({
      success: true,
      message: "Private event request submitted successfully",
      id: counter,
    });
  } catch (error: any) {
    console.error("[Private Event API Error]", error);
    return res.status(500).json({ success: false, error: "Internal server error." });
  }
}
