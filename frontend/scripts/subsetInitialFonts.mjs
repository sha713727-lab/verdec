import fs from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";

const glyphs =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789" +
  " .,;:!?@#&()-/'\"’“”–—";

const jobs = [
  {
    input: "src/shared/fonts/utendo/Utendo-Regular.ttf",
    output: "src/shared/fonts/utendo/Utendo-Regular.latin.woff2",
  },
  {
    input: "src/shared/fonts/utendo/Utendo-Bold.ttf",
    output: "src/shared/fonts/utendo/Utendo-Bold.latin.woff2",
  },
  {
    input: "src/shared/fonts/astonpoliz/Astonpoliz.ttf",
    output: "src/shared/fonts/astonpoliz/Astonpoliz.latin.woff2",
  },
];

for (const job of jobs) {
  const input = fs.readFileSync(path.resolve(job.input));
  const output = await subsetFont(input, glyphs, { targetFormat: "woff2" });
  fs.writeFileSync(path.resolve(job.output), output);
  console.log(
    `${path.basename(job.output)}: ${(output.length / 1024).toFixed(1)} KiB`,
  );
}
