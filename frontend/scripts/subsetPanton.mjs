import fs from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";

const glyphs =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789" +
  " .,;:!?@#&()-/'\"’“”–—";

const pantonDir = path.resolve("src/shared/fonts/panton");
const sources = [
  "Panton-Trial-Regular.ttf",
  "Panton-Trial-SemiBold.ttf",
];

for (const fileName of sources) {
  const inputPath = path.join(pantonDir, fileName);
  const input = fs.readFileSync(inputPath);
  const output = await subsetFont(input, glyphs, { targetFormat: "woff2" });
  const outputName = fileName.replace(/\.ttf$/i, ".latin.woff2");
  const outputPath = path.join(pantonDir, outputName);
  fs.writeFileSync(outputPath, output);
  console.log(
    `${outputName}: ${(output.length / 1024).toFixed(1)} KiB (from ${(input.length / 1024).toFixed(1)} KiB)`,
  );
}
