/**
 * Telegram Bot API client and helper functions
 */

export interface TelegramMessage {
  message_id: number;
  chat: {
    id: number;
    type: string;
    first_name?: string;
    last_name?: string;
    username?: string;
  };
  from?: {
    id: number;
    is_bot: boolean;
    first_name?: string;
    last_name?: string;
    username?: string;
  };
  text?: string;
  date: number;
}

export interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
  edited_message?: TelegramMessage;
}

/**
 * Escapes characters for Telegram Markdown format
 */
export function escapeMarkdown(text: any): string {
  if (text === undefined || text === null) return "";
  const str = String(text);
  // In Telegram Markdown, escape specific characters
  return str.replace(/[_*`\[\]()]/g, "\\$&");
}

/**
 * Get date and time received in Europe/Sofia timezone
 */
export function getSofiaDateTime(): { dateStr: string; timeStr: string } {
  const now = new Date();
  
  try {
    // Format date as DD.MM.YYYY in Europe/Sofia timezone
    const dateOptions: Intl.DateTimeFormatOptions = {
      timeZone: "Europe/Sofia",
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    };
    
    // en-GB format outputs DD/MM/YYYY
    const dateFormatter = new Intl.DateTimeFormat("en-GB", dateOptions);
    const formattedParts = dateFormatter.formatToParts(now);
    const day = formattedParts.find(p => p.type === "day")?.value || "02";
    const month = formattedParts.find(p => p.type === "month")?.value || "07";
    const year = formattedParts.find(p => p.type === "year")?.value || "2026";
    const dateStr = `${day}.${month}.${year}`;

    // Format time as HH:MM:SS in Europe/Sofia timezone
    const timeOptions: Intl.DateTimeFormatOptions = {
      timeZone: "Europe/Sofia",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    };
    const timeFormatter = new Intl.DateTimeFormat("en-GB", timeOptions);
    const timeStr = timeFormatter.format(now);

    return { dateStr, timeStr };
  } catch (error) {
    console.error("[Telegram DateTime Error] Failed to get Sofia time, falling back:", error);
    // Safe fallback in case of env issues
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    return {
      dateStr: `${day}.${month}.${year}`,
      timeStr: `${hours}:${minutes}:${seconds}`
    };
  }
}

/**
 * Send a message via Telegram Bot API
 */
export async function sendTelegramMessage(chatId: string | number, text: string, parseMode: "Markdown" | "HTML" | null = "Markdown"): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.error("[Telegram Error] TELEGRAM_BOT_TOKEN environment variable is not defined.");
    return false;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        ...(parseMode ? { parse_mode: parseMode } : {}),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Telegram API Error] Status: ${response.status}, Details: ${errorText}`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Telegram Network Error]", error);
    return false;
  }
}

/**
 * Send a photo via Telegram Bot API with captions
 */
export async function sendTelegramPhoto(chatId: string | number, base64Image: string, caption: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.error("[Telegram Error] TELEGRAM_BOT_TOKEN environment variable is not defined.");
    return false;
  }

  // Extract base64 content
  const matches = base64Image.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    console.error("[Telegram Error] Invalid base64 photo structure.");
    return false;
  }

  const mimeType = matches[1];
  const base64Data = matches[2];
  const buffer = Buffer.from(base64Data, "base64");

  const url = `https://api.telegram.org/bot${token}/sendPhoto`;

  try {
    const formData = new FormData();
    formData.append("chat_id", String(chatId));
    
    // Create Blob from buffer using global Blob
    const blob = new Blob([buffer], { type: mimeType });
    const fileExtension = mimeType.split("/")[1] || "jpg";
    formData.append("photo", blob, `custom_cake_request.${fileExtension}`);
    formData.append("caption", caption);
    formData.append("parse_mode", "Markdown");

    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Telegram Photo API Error] Status: ${response.status}, Details: ${errorText}`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Telegram Photo Network Error]", error);
    return false;
  }
}

/**
 * Extracts chat ID and text from an incoming Telegram webhook update
 */
export function parseWebhookUpdate(body: any): { chatId: number | null; text: string | null } {
  if (!body || typeof body !== "object") {
    return { chatId: null, text: null };
  }

  const update = body as TelegramUpdate;
  const message = update.message || update.edited_message;

  if (!message || !message.chat || typeof message.chat.id !== "number") {
    return { chatId: null, text: null };
  }

  return {
    chatId: message.chat.id,
    text: message.text || null,
  };
}
