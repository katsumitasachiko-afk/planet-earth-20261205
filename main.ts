import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const source = readFileSync(new URL("./patch-note.txt", import.meta.url));
  const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(source);
  const note = text.slice(0, -1);

  if (
    !text.endsWith("\n") ||
    note.trim().length === 0 ||
    [...note].length > 180 ||
    /[\p{Cc}\p{Cf}\u2028\u2029]/u.test(note)
  ) {
    throw new Error(
      "patch-note.txt must be one nonempty UTF-8 line of at most 180 characters, no embedded controls, and exactly one final LF.",
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR is set but empty; supply an existing output directory.");
    }

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const outputPath = join(outputDirectory, "entry.txt");
    writeFileSync(outputPath, source);
    chmodSync(outputPath, 0o644);
  }

  process.stdout.write(source);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the Planet Earth patch note: ${detail}\n`);
  process.exitCode = 1;
}
