import type { VercelRequest, VercelResponse } from "@vercel/node";
import { parseWebhookUpdate, sendTelegramMessage } from "./_lib/telegram.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 1. Method check (Telegram webhooks are always POST)
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({
      success: false,
      error: `Method ${req.method} not allowed`,
    });
  }

  // Structured log for Vercel
  console.log("[Telegram Webhook API] Incoming webhook update received:", {
    method: req.method,
    headers: {
      "content-type": req.headers["content-type"],
    },
    timestamp: new Date().toISOString()
  });

  try {
    // 2. Validate environment variables
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      console.error("[Telegram Webhook API Error] TELEGRAM_BOT_TOKEN is not configured.");
      return res.status(500).json({
        success: false,
        error: "Server configuration error: Telegram Bot Token is not configured."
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
        console.error("[Telegram Webhook API Parsing Error] Body is string but failed to parse as JSON:", {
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

    // 4. Extract update information using parseWebhookUpdate
    const { chatId, text } = parseWebhookUpdate(body);

    if (!chatId) {
      console.warn("[Telegram Webhook API] Invalid or empty update payload received: Could not extract chatId.");
      return res.status(400).json({
        success: false,
        error: "Invalid payload: Could not extract chatId.",
      });
    }

    const messageText = text || "";
    console.log(`[Telegram Webhook API] Received message from chat ${chatId}: "${messageText}"`);

    // Prepare response message text
    const responseText = `Received: ${messageText}`;

    console.log("[Telegram Webhook API] Replying back to the user/group...");

    // 5. Send reply with isolated catch block
    let sent = false;
    try {
      sent = await sendTelegramMessage(chatId, responseText);
    } catch (telegramError: any) {
      console.error("[Telegram Webhook API Error] Critical failure calling sendTelegramMessage:", {
        error: telegramError?.message || telegramError,
        stack: telegramError?.stack
      });
    }

    if (!sent) {
      console.error("[Telegram Webhook API Error] Failed to send reply message via Telegram Bot API.");
      return res.status(502).json({
        success: false,
        error: "Failed to send reply message via Telegram Bot API.",
      });
    }

    console.log("[Telegram Webhook API] Webhook update processed and replied successfully.");
    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error("[Telegram Webhook API Unhandled Error] Catastrophic crash prevented:", {
      error: error?.message || error,
      stack: error?.stack,
      timestamp: new Date().toISOString()
    });
    return res.status(500).json({
      success: false,
      error: "Internal server error inside webhook handler.",
      details: process.env.NODE_ENV === "development" ? error?.message : undefined
    });
  }
}
