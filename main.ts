import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The opening promise: what the battery could have done.
const OPENING = "I could have lasted till morning on Low Power Mode.";
// The countdown: each 'Later' tap as the charge dropped.
const COUNTDOWN = "You tapped 'Later' at 20%, 'Later' at 10%, 'Later' at 5.";
// The closing line.
const CLOSING = "This is the later you chose.";

const MESSAGE = [OPENING, COUNTDOWN, CLOSING].join(" ");

const MAX_LENGTH = 200;

function validate(message: string): void {
  if (message.length === 0) {
    throw new Error("Message is empty.");
  }
  if (message.trim().length === 0) {
    throw new Error("Message is only whitespace.");
  }
  if (/[\r\n]/.test(message)) {
    throw new Error("Message must be a single line (no line breaks).");
  }
  if (message.length > MAX_LENGTH) {
    throw new Error(
      `Message is ${message.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
}

function main(): void {
  validate(MESSAGE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const filePath = join(outputDir, "entry.txt");
  writeFileSync(filePath, MESSAGE + "\n", "utf8");

  console.log(`Wrote ${MESSAGE.length} characters to ${filePath}`);
}

try {
  main();
} catch (err) {
  console.error(`Error: ${(err as Error).message}`);
  process.exit(1);
}
