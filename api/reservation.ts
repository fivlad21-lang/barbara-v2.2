import type { VercelRequest, VercelResponse } from "@vercel/node";
import { escapeMarkdown, sendTelegramMessage, getSofiaDateTime } from "./_lib/telegram.js";
import { getNextCounter } from "./_lib/counters.js";
import { isRateLimited } from "./_lib/rate-limit.js";

// Helper functions for validation
function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidPhone(phone: string): boolean {
  const re = /^[+\s()0-9-]+$/;
  return re.test(phone) && phone.trim().length >= 5;
}

function isValidDate(dateStr: string): boolean {
  const d = new Date(dateStr);
  return !isNaN(d.getTime());
}

function validateReservationRequest(data: any): { 
  isValid: boolean; 
  errors: string[] 
} {
  const errors: string[] = [];
  const required = ["name", "phone", "date", "time", "guests"];
  
  for (const field of required) {
    if (data[field] === undefined || data[field] === null || String(data[field]).trim() === "") {
      errors.push(`${field} is required`);
    }
  }
  
  // Email validation (optional field)
  if (data.email && typeof data.email === "string" && !isValidEmail(data.email)) {
    errors.push("Invalid email format");
  }
  
  // Phone validation
  if (data.phone && typeof data.phone === "string" && !isValidPhone(data.phone)) {
    errors.push("Invalid phone number format");
  }
  
  // Date validation
  if (data.date && typeof data.date === "string" && !isValidDate(data.date)) {
    errors.push("Invalid date format");
  }

  // Guests validation
  if (data.guests !== undefined && data.guests !== null) {
    const guestsNum = Number(data.guests);
    if (isNaN(guestsNum) || guestsNum <= 0) {
      errors.push("Guests must be a positive number");
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Parses various time formats into total minutes from midnight.
 */
function parseTimeToMinutes(timeStr: string): number | null {
  const cleanStr = timeStr.trim().toUpperCase();
  
  const ampmMatch = cleanStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (ampmMatch) {
    let hour = parseInt(ampmMatch[1], 10);
    const minute = parseInt(ampmMatch[2], 10);
    const ampm = ampmMatch[3];
    
    if (hour < 1 || hour > 12 || minute < 0 || minute > 59) {
      return null;
    }
    
    if (ampm === "PM" && hour !== 12) {
      hour += 12;
    } else if (ampm === "AM" && hour === 12) {
      hour = 0;
    }
    
    return hour * 60 + minute;
  }
  
  const hhmmMatch = cleanStr.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (hhmmMatch) {
    const hour = parseInt(hhmmMatch[1], 10);
    const minute = parseInt(hhmmMatch[2], 10);
    
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
      return null;
    }
    
    return hour * 60 + minute;
  }
  
  return null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({
      success: false,
      error: `Method ${req.method} not allowed`,
    });
  }

  // Rate Limiting Check
  if (isRateLimited(req, "reservation")) {
    return res.status(429).json({
      success: false,
      error: "Too many requests. Please wait before submitting again.",
    });
  }

  console.log("[Reservation API] Incoming request:", {
    method: req.method,
    headers: { "content-type": req.headers["content-type"] },
    timestamp: new Date().toISOString()
  });

  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error("[Reservation API Error] Missing Telegram configuration.");
      return res.status(500).json({
        success: false,
        error: "Server configuration error: Missing Telegram credentials",
      });
    }

    // Safe request body normalization layer
    let body: any;
    if (req.body === undefined || req.body === null) {
      body = {};
    } else if (typeof req.body === "string") {
      try {
        body = JSON.parse(req.body);
      } catch (parseError: any) {
        return res.status(400).json({
          success: false,
          error: "Invalid request payload: Failed to parse request body as JSON.",
        });
      }
    } else if (typeof req.body === "object") {
      body = req.body;
    } else {
      body = {};
    }

    const name = body.name !== undefined && body.name !== null ? String(body.name).trim() : "";
    const phone = body.phone !== undefined && body.phone !== null ? String(body.phone).trim() : "";
    const date = body.date !== undefined && body.date !== null ? String(body.date).trim() : "";
    const time = body.time !== undefined && body.time !== null ? String(body.time).trim() : "";
    const guests = body.guests !== undefined && body.guests !== null ? String(body.guests).trim() : "";
    const comment = body.comment !== undefined && body.comment !== null ? String(body.comment).trim() : "";

    const normalizedData = { name, phone, date, time, guests, comment };

    // Validation
    const validation = validateReservationRequest(normalizedData);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        details: validation.errors
      });
    }

    // Operating hours check
    const minutesFromMidnight = parseTimeToMinutes(time);
    if (minutesFromMidnight === null) {
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        details: ["Invalid reservation time format. Please provide time in HH:mm or hh:mm AM/PM format."]
      });
    }

    const MIN_OPERATING_MINUTES = 8 * 60;  // 08:00
    const MAX_OPERATING_MINUTES = 22 * 60; // 22:00

    if (minutesFromMidnight < MIN_OPERATING_MINUTES || minutesFromMidnight >= MAX_OPERATING_MINUTES) {
      return res.status(400).json({
        success: false,
        error: "Reservations are only accepted between 08:00 and 22:00."
      });
    }

    // Get sequential counter and Sofia datetime received
    const counter = getNextCounter("tableReservation");
    const { dateStr: dateReceived, timeStr: timeReceived } = getSofiaDateTime();

    const cleanId = counter.startsWith('#') ? counter.slice(1) : counter;

    // Format premium Markdown Telegram notification
    const formattedMessage = `📌 *New Booking:* \`#${escapeMarkdown(cleanId)}\`

📅 *Date:* ${escapeMarkdown(date)}
🕒 *Time:* ${escapeMarkdown(time)}

👤 *Customer:* ${escapeMarkdown(name)}

📞 *Phone:* \`${escapeMarkdown(phone)}\`

📍 *Service Type:* Table Reservation

📝 *Details:*
👥 Guests: \`${escapeMarkdown(guests)}\`
💬 Comment: _${escapeMarkdown(comment || "None")}_

----------------------------------------
🤖 *Barbara Café System*
----------------------------------------`;

    console.log("[Reservation API] Sending notification message to Telegram...");

    let sent = false;
    try {
      sent = await sendTelegramMessage(chatId, formattedMessage);
    } catch (telegramError: any) {
      console.error("[Reservation API Error] Failed calling sendTelegramMessage:", telegramError);
    }

    if (!sent) {
      return res.status(502).json({
        success: false,
        error: "Failed to send reservation notification to Telegram."
      });
    }

    return res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      id: counter, // return the counter as reservation ID
    });
  } catch (error: any) {
    console.error("[Reservation API Error] Catastrophic exception caught:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error inside reservation handler.",
    });
  }
}
