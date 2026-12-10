export type MessageType = "S" | "Q";

/** [cx, cy, rotationDeg] in design px at the 1426px base width. */
export type WorkPose = readonly [number, number, number];

export type WorkTile = {
  id: string;
  type: MessageType;
  w: number;
  h: number;
  z: number;
  B: WorkPose;
  A: WorkPose;
  text: string;
  sender: string;
  time: string;
};

export type HeadFragment = {
  id: string;
  text: string;
  x: number;
  y: number;
  target: number;
  z: number;
};

export type WorkCopy = {
  accessibleTitle: string;
  illustrativeNote: string;
  paragraphs: readonly [string, string];
  mediaCaption: string;
  mediaNote: string;
  posterSrc: string;
  videoMp4: string;
  videoWebm: string;
};
