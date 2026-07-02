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
  if (isRateLimited(req, "request-bill")) {
    return res.status(429).json({
      success: false,
      error: "Too many requests. Please wait before submitting again.",
    });
  }

  // Structured log for Vercel
  console.log("[Request Bill API] Incoming request:", {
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
      console.error("[Request Bill API Error] Missing Telegram configuration:", {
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
        console.error("[Request Bill API Parsing Error] Body is string but failed to parse as JSON:", {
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
    const tableNumber = body.tableNumber !== undefined && body.tableNumber !== null ? String(body.tableNumber).trim() : "";
    const paymentMethod = body.paymentMethod !== undefined && body.paymentMethod !== null ? String(body.paymentMethod).trim() : "";

    if (!tableNumber) {
      console.warn("[Request Bill API Validation Failed] Missing tableNumber");
      return res.status(400).json({
        success: false,
        error: "Table number is required.",
      });
    }

    const { dateStr: dateReceived, timeStr: timeReceived } = getSofiaDateTime();

    // 5. Format notification message
    const formattedMessage = `📌 *Bill Request*

📅 *Date:* ${dateReceived}
🕒 *Time:* ${timeReceived}

👤 *Customer:* Guest at Table ${escapeMarkdown(tableNumber)}

📍 *Service Type:* Table Service

📝 *Details:*
📍 Table Number: \`${escapeMarkdown(tableNumber)}\`
💳 Payment Method: ${paymentMethod ? escapeMarkdown(paymentMethod) : "Not specified"}

----------------------------------------
🤖 *Barbara Café System*
----------------------------------------`;

    console.log("[Request Bill API] Dispatching notification to Telegram...");

    // 6. Send message with isolated catch block
    let sent = false;
    try {
      sent = await sendTelegramMessage(chatId, formattedMessage);
    } catch (telegramError: any) {
      console.error("[Request Bill API Error] Critical failure calling sendTelegramMessage:", {
        error: telegramError?.message || telegramError,
        stack: telegramError?.stack
      });
    }

    if (!sent) {
      console.error("[Request Bill API Error] Telegram notification failed to send.");
      return res.status(502).json({
        success: false,
        error: "Failed to send bill request notification to Telegram.",
      });
    }

    console.log("[Request Bill API] Bill request notification sent successfully.");
    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error("[Request Bill API Unhandled Error] Catastrophic crash prevented:", {
      error: error?.message || error,
      stack: error?.stack,
      timestamp: new Date().toISOString()
    });
    return res.status(500).json({
      success: false,
      error: "Internal server error inside request bill handler.",
      details: process.env.NODE_ENV === "development" ? error?.message : undefined
    });
  }
}
