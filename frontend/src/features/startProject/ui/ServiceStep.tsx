import { projectCopy, projectServiceLabels } from "../model/projectCopy";
import {
  projectServices,
  type ProjectService,
} from "../model/projectTypes";
import { ProjectActionButton } from "./ProjectActionButton";

type Props = {
  selected: ProjectService | null;
  locked: boolean;
  onSelect: (service: ProjectService) => void;
  onBack: () => void;
  onContinue: () => void;
};

export function ServiceStep({
  selected,
  locked,
  onSelect,
  onBack,
  onContinue,
}: Props) {
  return (
    <>
      <div className="project-stage" data-step-content>
        <h1 className="project-heading" tabIndex={-1}>
          {projectCopy.serviceHeading}
        </h1>
        <div
          className="project-chips"
          role="group"
          aria-label="Service options"
        >
          {projectServices.map((service) => (
            <button
              key={service}
              type="button"
              className="project-chip"
              data-selected={selected === service ? "true" : "false"}
              aria-pressed={selected === service}
              disabled={locked}
              onClick={() => onSelect(service)}
            >
              {projectServiceLabels[service]}
            </button>
          ))}
        </div>
      </div>
      <div className="project-actions">
        <ProjectActionButton
          label={projectCopy.backLabel}
          direction="back"
          disabled={locked}
          onClick={onBack}
        />
        <ProjectActionButton
          label={projectCopy.continueLabel}
          direction="next"
          variant="primary"
          disabled={locked || !selected}
          onClick={onContinue}
        />
      </div>
    </>
  );
}
