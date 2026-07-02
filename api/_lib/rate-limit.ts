import type { VercelRequest } from "@vercel/node";

export const RATE_LIMIT_WINDOW = 30000; // 30 seconds in milliseconds

// Simple in-memory map to store IP + endpoint request timestamps
const rateLimitStore = new Map<string, number>();

// Track the last time cleanup was run to avoid running it continuously
let lastCleanup = Date.now();

/**
 * Clean up expired rate limit entries (older than the rate limit window)
 */
function cleanupExpiredEntries() {
  const now = Date.now();
  // Run cleanup at most once per minute to ensure optimal performance
  if (now - lastCleanup > 60000) {
    for (const [key, timestamp] of rateLimitStore.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW) {
        rateLimitStore.delete(key);
      }
    }
    lastCleanup = now;
  }
}

/**
 * Extracts and normalizes the client's IP address from Vercel / server headers
 * in a secure manner, preventing client bypasses.
 */
export function getClientIp(req: VercelRequest): string {
  // Use trusted Vercel proxy headers first
  const xForwardedFor = req.headers["x-forwarded-for"];
  if (xForwardedFor) {
    if (typeof xForwardedFor === "string") {
      const parts = xForwardedFor.split(",");
      // First IP is always the original client IP
      const clientIp = parts[0].trim();
      if (clientIp) return normalizeIp(clientIp);
    } else if (Array.isArray(xForwardedFor) && xForwardedFor.length > 0) {
      const clientIp = xForwardedFor[0].trim();
      if (clientIp) return normalizeIp(clientIp);
    }
  }

  const xRealIp = req.headers["x-real-ip"];
  if (typeof xRealIp === "string" && xRealIp.trim()) {
    return normalizeIp(xRealIp.trim());
  }

  // Fallback to socket remoteAddress
  if (req.socket && req.socket.remoteAddress) {
    return normalizeIp(req.socket.remoteAddress);
  }

  return "127.0.0.1";
}

/**
 * Normalizes IPv4 and IPv6-mapped IPv4 addresses (e.g. ::ffff:127.0.0.1)
 */
function normalizeIp(ip: string): string {
  const cleanIp = ip.trim();
  if (cleanIp.startsWith("::ffff:")) {
    return cleanIp.substring(7);
  }
  return cleanIp;
}

/**
 * Checks if a request from a specific IP to a specific endpoint exceeds the rate limit.
 * Returns true if the request is rate-limited (blocked), and false if allowed.
 */
export function isRateLimited(req: VercelRequest, endpoint: string): boolean {
  cleanupExpiredEntries();

  const ip = getClientIp(req);
  const key = `${ip}:${endpoint}`;
  const now = Date.now();

  const lastRequestTime = rateLimitStore.get(key);
  if (lastRequestTime && (now - lastRequestTime < RATE_LIMIT_WINDOW)) {
    console.warn(`[Rate Limit Blocked] IP: ${ip} on Endpoint: ${endpoint}. Last request: ${now - lastRequestTime}ms ago.`);
    return true;
  }

  // Update request timestamp
  rateLimitStore.set(key, now);
  return false;
}
