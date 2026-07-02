import type { VercelRequest, VercelResponse } from "@vercel/node";
import { escapeMarkdown, sendTelegramMessage, sendTelegramPhoto, getSofiaDateTime } from "./_lib/telegram.js";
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
  if (isRateLimited(req, "custom-cake")) {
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

    const { name, phone, eventDate, cakeSize, portions, flavour, decoration, notes, referenceImage } = body;

    // Validate inputs
    if (!name || !phone || !eventDate || !cakeSize || !portions || !flavour || !decoration) {
      return res.status(400).json({ success: false, error: "Validation failed: Missing required fields" });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ success: false, error: "Validation failed: Invalid phone number" });
    }

    const portionsNum = Number(portions);
    if (isNaN(portionsNum) || portionsNum <= 0) {
      return res.status(400).json({ success: false, error: "Validation failed: Portions count must be greater than zero" });
    }

    // Get sequential counter and Sofia datetime received
    const counter = getNextCounter("customCake");
    const { dateStr: dateReceived, timeStr: timeReceived } = getSofiaDateTime();

    const imageAttached = !!referenceImage && referenceImage.startsWith("data:image/");

    const cleanId = counter.startsWith('#') ? counter.slice(1) : counter;

    // Format premium Markdown Telegram notification
    const formattedMessage = `📌 *New Booking:* \`#${escapeMarkdown(cleanId)}\`

📅 *Date:* ${escapeMarkdown(eventDate)}
🕒 *Time:* N/A

👤 *Customer:* ${escapeMarkdown(name)}

📞 *Phone:* \`${escapeMarkdown(phone)}\`

📍 *Service Type:* Custom Cake Request

📝 *Details:*
🍰 Cake Size: ${escapeMarkdown(cakeSize)}
👥 Portions: \`${portionsNum}\`
😋 Preferred Flavour: ${escapeMarkdown(flavour)}
🎨 Decoration: _${escapeMarkdown(decoration)}_
📷 Reference Image: ${imageAttached ? "Attached" : "None"}
💬 Notes: _${escapeMarkdown(notes || "None")}_

----------------------------------------
🤖 *Barbara Café System*
----------------------------------------`;

    let sent = false;
    
    if (imageAttached) {
      console.log("[Custom Cake API] Attempting to send custom cake request with reference image...");
      sent = await sendTelegramPhoto(chatId, referenceImage, formattedMessage);
      
      if (!sent) {
        console.warn("[Custom Cake API] Photo delivery failed, falling back to standard text notification...");
        const fallbackMessage = formattedMessage + "\n⚠️ _[Note: Customer uploaded a reference image, but it exceeded size limits or failed to transmit to Telegram.]_";
        sent = await sendTelegramMessage(chatId, fallbackMessage);
      }
    } else {
      console.log("[Custom Cake API] Sending standard text-only cake request...");
      sent = await sendTelegramMessage(chatId, formattedMessage);
    }

    if (!sent) {
      return res.status(502).json({ success: false, error: "Failed to send notification to Telegram." });
    }

    return res.status(201).json({
      success: true,
      message: "Custom cake request submitted successfully",
      id: counter,
    });
  } catch (error: any) {
    console.error("[Custom Cake API Error]", error);
    return res.status(500).json({ success: false, error: "Internal server error." });
  }
}
