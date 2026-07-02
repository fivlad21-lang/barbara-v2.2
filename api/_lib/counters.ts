import fs from "fs";
import path from "path";

const COUNTER_FILE = path.join("/tmp", "barbara_counters.json");

export interface Counters {
  tableReservation: number;
  bakeryPreorder: number;
  pickupOrder: number;
  customCake: number;
  privateEvent: number;
}

const defaultCounters: Counters = {
  tableReservation: 0,
  bakeryPreorder: 0,
  pickupOrder: 0,
  customCake: 0,
  privateEvent: 0,
};

// Warm in-memory cache to maintain counters even if filesystem suffers unexpected issues
let memoryCounters: Counters = { ...defaultCounters };

/**
 * Reads counters from the local /tmp folder (ephemeral but persistent during Serverless function warm state)
 */
function readCounters(): Counters {
  try {
    if (fs.existsSync(COUNTER_FILE)) {
      const content = fs.readFileSync(COUNTER_FILE, "utf8");
      const parsed = JSON.parse(content);
      memoryCounters = { ...defaultCounters, ...parsed };
    }
  } catch (error) {
    console.error("[Counters Helper] Warning reading /tmp/barbara_counters.json, using memory cache:", error);
  }
  return memoryCounters;
}

/**
 * Writes counters to the local /tmp folder
 */
function writeCounters(counters: Counters): void {
  try {
    fs.writeFileSync(COUNTER_FILE, JSON.stringify(counters), "utf8");
  } catch (error) {
    console.error("[Counters Helper] Warning writing /tmp/barbara_counters.json:", error);
  }
}

/**
 * Atomically increments the requested counter and returns the left-padded format (e.g., "#001")
 */
export function getNextCounter(type: keyof Counters): string {
  const counters = readCounters();
  
  // Increment counter
  const currentValue = counters[type] || 0;
  counters[type] = currentValue + 1;
  
  // Write and cache
  writeCounters(counters);
  memoryCounters = counters;
  
  // Left pad with zeros to match client's requested "#001" style
  return `#${String(counters[type]).padStart(3, "0")}`;
}
