import type { VercelRequest, VercelResponse } from "@vercel/node";
import { escapeMarkdown, sendTelegramMessage, getSofiaDateTime } from "./_lib/telegram.js";
import { isRateLimited } from "./_lib/rate-limit.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 1. Method check
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({
      success: false,
      error: `Method ${req.method} not allowed`,
    });
  }

  // Rate Limiting Check
  if (isRateLimited(req, "contact-staff")) {
    return res.status(429).json({
      success: false,
      error: "Too many requests. Please wait before submitting again.",
    });
  }

  // Structured log for Vercel
  console.log("[Contact Staff API] Incoming request:", {
    method: req.method,
    headers: {
      "content-type": req.headers["content-type"],
    },
    timestamp: new Date().toISOString()
  });

  try {
    // 2. Validate environment variables
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error("[Contact Staff API Error] Missing Telegram configuration:", {
        botToken: botToken ? "configured" : "missing",
        chatId: chatId ? "configured" : "missing"
      });
      return res.status(500).json({
        success: false,
        error: "Server configuration error: Missing Telegram credentials",
        missing: [
          !botToken && "TELEGRAM_BOT_TOKEN",
          !chatId && "TELEGRAM_CHAT_ID"
        ].filter(Boolean)
      });
    }

    // 3. Safe body parsing / normalization layer
    let body: any;
    if (req.body === undefined || req.body === null) {
      body = {};
    } else if (typeof req.body === "string") {
      try {
        body = JSON.parse(req.body);
      } catch (parseError: any) {
        console.error("[Contact Staff API Parsing Error] Body is string but failed to parse as JSON:", {
          rawBody: req.body,
          error: parseError?.message || parseError
        });
        return res.status(400).json({
          success: false,
          error: "Invalid request payload: Failed to parse request body as JSON.",
          details: [parseError?.message || "JSON syntax error"]
        });
      }
    } else if (typeof req.body === "object") {
      body = req.body;
    } else {
      body = {};
    }

    // 4. Input validation and coercion
    const name = body.name !== undefined && body.name !== null ? String(body.name).trim() : "";
    const email = body.email !== undefined && body.email !== null ? String(body.email).trim() : "";
    const message = body.message !== undefined && body.message !== null ? String(body.message).trim() : "";

    if (!message) {
      console.warn("[Contact Staff API Validation Failed] Missing message content");
      return res.status(400).json({
        success: false,
        error: "Message content is required.",
      });
    }

    const { dateStr: dateReceived, timeStr: timeReceived } = getSofiaDateTime();

    // 5. Format notification message
    const formattedMessage = `📌 *Staff Contact Request*

📅 *Date:* ${dateReceived}
🕒 *Time:* ${timeReceived}

👤 *Customer:* ${name ? escapeMarkdown(name) : "Anonymous"}

📞 *Phone:* N/A
✉️ *Email:* \`${email ? escapeMarkdown(email) : "Not provided"}\`

📍 *Service Type:* General Inquiry

📝 *Details:*
💬 Message: _${escapeMarkdown(message)}_

----------------------------------------
🤖 *Barbara Café System*
----------------------------------------`;

    console.log("[Contact Staff API] Dispatching notification to Telegram...");

    // 6. Send message with isolated catch block
    let sent = false;
    try {
      sent = await sendTelegramMessage(chatId, formattedMessage);
    } catch (telegramError: any) {
      console.error("[Contact Staff API Error] Critical failure calling sendTelegramMessage:", {
        error: telegramError?.message || telegramError,
        stack: telegramError?.stack
      });
    }

    if (!sent) {
      console.error("[Contact Staff API Error] Telegram notification failed to send.");
      return res.status(502).json({
        success: false,
        error: "Failed to send contact notification to Telegram.",
      });
    }

    console.log("[Contact Staff API] Contact notification sent successfully.");
    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error("[Contact Staff API Unhandled Error] Catastrophic crash prevented:", {
      error: error?.message || error,
      stack: error?.stack,
      timestamp: new Date().toISOString()
    });
    return res.status(500).json({
      success: false,
      error: "Internal server error inside contact staff handler.",
      details: process.env.NODE_ENV === "development" ? error?.message : undefined
    });
  }
}
