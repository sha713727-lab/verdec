"use client";

import { useHomeMotion } from "../hooks/useHomeMotion";
import { ConversationScene } from "./ConversationScene";
import { EnquiryScene } from "./EnquiryScene";
import { GaugeScene } from "./GaugeScene";
import { EvidenceStory } from "./EvidenceStory";
import { ProcessScene } from "./ProcessScene";
import { ProgressStrip } from "./ProgressStrip";

type StoryShellProps = {
  children: React.ReactNode;
};

export function StoryShell({ children }: StoryShellProps) {
  useHomeMotion();

  return (
    <>
      <div className="svh-probe" aria-hidden="true" />
      <ProgressStrip />
      <div id="smooth-wrapper">
        <div id="smooth-content" data-home-root>
          <ConversationScene />
          <GaugeScene />
          <EvidenceStory />
          <ProcessScene />
          <EnquiryScene />
          {children}
        </div>
      </div>
    </>
  );
}
