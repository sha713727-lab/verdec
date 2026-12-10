import { SvgArt } from "./SvgArt";

const oakReinSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M48 168c18-28 38-52 70-58 22-4 40 6 54 22 10 12 22 28 34 30"/><path d="M118 110c8-22 28-40 52-44 14-2 28 6 36 18"/><path d="M96 168v36M148 152v52M188 160v44"/><circle cx="176" cy="84" r="10"/><path d="M40 196h176"/></svg>`;

export function OakReinArt() {
  return <SvgArt markup={oakReinSvg} />;
}
