import {
  projectBudgetConfig,
  type ProjectBudgetId,
} from "../model/projectBudgetConfig";
import { projectCopy } from "../model/projectCopy";
import { ProjectActionButton } from "./ProjectActionButton";

type Props = {
  selected: string | null;
  locked: boolean;
  onSelect: (budgetId: ProjectBudgetId) => void;
  onBack: () => void;
};

export function BudgetStep({
  selected,
  locked,
  onSelect,
  onBack,
}: Props) {
  return (
    <>
      <div className="project-stage" data-step-content>
        <h1 className="project-heading" tabIndex={-1}>
          {projectCopy.budgetHeading}
        </h1>
        <p className="project-caption">{projectBudgetConfig.currencyCaption}</p>
        <div
          className="project-chips"
          role="group"
          aria-label="Budget options"
        >
          {projectBudgetConfig.options.map((option) => (
            <button
              key={option.id}
              type="button"
              className="project-chip"
              data-selected={selected === option.id ? "true" : "false"}
              aria-pressed={selected === option.id}
              disabled={locked}
              onClick={() => onSelect(option.id)}
            >
              {option.label}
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
        <span aria-hidden="true" />
      </div>
    </>
  );
}
