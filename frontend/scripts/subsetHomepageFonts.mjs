import fs from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";

const glyphs = [
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  "0123456789",
  " .,;:!?@#&()[]{}/\\-_'\"’“”–—·+*=%<>",
  "→←↑↓",
  "áàâäãåéèêëíìîïóòôöõúùûüýÿñçÁÀÂÄÃÅÉÈÊËÍÌÎÏÓÒÔÖÕÚÙÛÜÝÑÇ",
].join("");

const jobs = [
  // Panton Trial sources intentionally omitted — glyphs watermark "TRIAL FONT".
  ["utendo/Utendo-Regular.ttf", "utendo/Utendo-Regular.latin.woff2"],
  ["utendo/Utendo-Bold.ttf", "utendo/Utendo-Bold.latin.woff2"],
  ["astonpoliz/Astonpoliz.ttf", "astonpoliz/Astonpoliz.latin.woff2"],
  ["bigNoodleTitling/big_noodle_titling.ttf", "bigNoodleTitling/big_noodle_titling.latin.woff2"],
  ["lemontea/Lemontea.ttf", "lemontea/Lemontea.latin.woff2"],
  ["champagneLimousines/ChampagneLimousines.ttf", "champagneLimousines/ChampagneLimousines.latin.woff2"],
  ["aliensAndCows/AliensAndCows.ttf", "aliensAndCows/AliensAndCows.latin.woff2"],
  ["eightOne/EightOne.ttf", "eightOne/EightOne.latin.woff2"],
];

const root = path.resolve("src/shared/fonts");

for (const [inputRel, outputRel] of jobs) {
  const inputPath = path.join(root, inputRel);
  const outputPath = path.join(root, outputRel);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing font source: ${inputPath}`);
  }
  const input = fs.readFileSync(inputPath);
  const output = await subsetFont(input, glyphs, { targetFormat: "woff2" });
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, output);
  console.log(
    `${outputRel}: ${(output.length / 1024).toFixed(1)} KiB`,
  );
}
