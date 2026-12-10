import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { projectCopy } from "../model/projectCopy";

export function SuccessStep() {
  return (
    <div className="project-stage project-success" data-step-content>
      <h1 tabIndex={-1}>{projectCopy.successTitle}</h1>
      <WaveRevealButton href="/contact" geometry="button">
        {projectCopy.successBackLabel}
      </WaveRevealButton>
    </div>
  );
}
