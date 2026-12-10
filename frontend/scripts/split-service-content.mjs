import fs from "node:fs";

const src = fs.readFileSync(
  "src/features/serviceDetail/model/serviceDetailContent.ts",
  "utf8",
);
const names = [
  "flightBookingContent",
  "truckDispatchContent",
  "financeAccountingContent",
  "technologyServicesContent",
];
const header = `import type { ServiceDetailContent } from "./serviceDetailTypes";\n\n`;
for (const name of names) {
  const re = new RegExp(
    `export const ${name}: ServiceDetailContent = {[\\s\\S]*?\\n};`,
  );
  const m = src.match(re);
  if (!m) throw new Error(`missing ${name}`);
  const file = `src/features/serviceDetail/model/${name}.ts`;
  fs.writeFileSync(file, `${header}${m[0]}\n`);
  console.log(file, m[0].split("\n").length);
}

fs.writeFileSync(
  "src/features/serviceDetail/model/serviceDetailContent.ts",
  `import type { ServiceDetailSlug } from "./serviceDetailSlugs";
import { financeAccountingContent } from "./financeAccountingContent";
import { flightBookingContent } from "./flightBookingContent";
import type { ServiceDetailContent } from "./serviceDetailTypes";
import { technologyServicesContent } from "./technologyServicesContent";
import { truckDispatchContent } from "./truckDispatchContent";

export type {
  CapabilityCard,
  ServiceDetailContent,
  StoryBlock,
} from "./serviceDetailTypes";

export {
  financeAccountingContent,
  flightBookingContent,
  technologyServicesContent,
  truckDispatchContent,
};

export function contentForSlug(slug: ServiceDetailSlug): ServiceDetailContent {
  switch (slug) {
    case "flight-booking":
      return flightBookingContent;
    case "truck-dispatch":
      return truckDispatchContent;
    case "finance-accounting":
      return financeAccountingContent;
    case "technology-services":
      return technologyServicesContent;
  }
}
`,
);
console.log("rewrote barrel");
