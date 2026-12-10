import type { HeadFragment, WorkCopy } from "./workMessageTypes";

export { TILES } from "./workTiles";

/** V3 §4.1 / §7 headline fragments — direct stage siblings. */
export const HEAD: readonly HeadFragment[] = [
  { id: "h1", text: "WE START BY ASKING", x: 72, y: 153, target: 605, z: 22 },
  { id: "h2", text: "THE RIGHT QUESTIONS", x: 72, y: 202, target: 655, z: 24 },
  { id: "h3", text: "TO FIND WHAT WORKS", x: 72, y: 251, target: 630, z: 28 },
  { id: "h4", text: "FOR YOU. WE", x: 1005, y: 251, target: 360, z: 44 },
  { id: "h5", text: "TURN IDEAS INTO ACTION", x: 405, y: 300, target: 705, z: 42 },
  {
    id: "h6",
    text: "WITHOUT THE GUESSWORK",
    x: 700,
    y: 349,
    target: 666,
    z: 56,
  },
];

export const workCopy: WorkCopy = {
  accessibleTitle:
    "We start by asking the right questions to find what works for you. We turn ideas into action without the guesswork.",
  illustrativeNote:
    "The short chat-style messages around this heading are illustrative examples of the process, not real client communication.",
  paragraphs: [
    "We begin by understanding what you need, asking the right questions and making the details clear. Our teams connect planning, technology and day-to-day operations so every project has a shared direction, a practical roadmap and a clear next step.",
    "We stay involved from the first conversation to delivery. You know what is happening, what comes next and where your input matters. We keep the work focused, collaborative and accountable.",
  ],
  mediaCaption: "HOW WE WORK, TOGETHER",
  mediaNote:
    "FROM THE FIRST CONVERSATION TO THE FINAL HANDOVER, EVERY STEP HAS A PURPOSE.",
  posterSrc: "/media/how-we-work/collaboration-poster.jpg",
  videoMp4: "/media/how-we-work/collaboration.mp4",
  videoWebm: "/media/how-we-work/collaboration.webm",
};
