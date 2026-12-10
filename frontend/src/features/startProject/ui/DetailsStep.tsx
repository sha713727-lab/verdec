import type { FormEvent } from "react";

import { projectCopy } from "../model/projectCopy";
import type { ProjectDraft } from "../model/projectTypes";
import { ProjectActionButton } from "./ProjectActionButton";

type Props = {
  draft: ProjectDraft;
  locked: boolean;
  submitting: boolean;
  error: string | null;
  fieldErrors: Record<string, string>;
  onChange: (patch: Partial<ProjectDraft>) => void;
  onBack: () => void;
  onSubmit: () => void;
};

function Field({
  id,
  label,
  value,
  error,
  type = "text",
  autoComplete,
  required,
  maxLength,
  onChange,
  area = false,
}: {
  id: string;
  label: string;
  value: string;
  error?: string | undefined;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
  onChange: (value: string) => void;
  area?: boolean;
}) {
  const filled = value.trim().length > 0;
  return (
    <div
      className="project-field"
      data-filled={filled ? "true" : "false"}
      data-invalid={error ? "true" : "false"}
      data-area={area ? "true" : "false"}
    >
      <label htmlFor={id}>{label}</label>
      {area ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          required={required}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      {error ? (
        <p className="project-field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function DetailsStep({
  draft,
  locked,
  submitting,
  error,
  fieldErrors,
  onChange,
  onBack,
  onSubmit,
}: Props) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <>
      <div className="project-stage" data-step-content>
        <div className="project-form-wrap">
          <a className="project-work-link" href={projectCopy.viewWorkHref}>
            {projectCopy.viewWorkLabel}
          </a>
          <p className="project-eyebrow">{projectCopy.detailsEyebrow}</p>
          <h1 className="project-form-title" tabIndex={-1}>
            <span>{projectCopy.detailsHeadingLine1}</span>
            <span>{projectCopy.detailsHeadingLine2}</span>
          </h1>
          <form className="project-form" onSubmit={handleSubmit} noValidate>
            <div className="project-form-row">
              <Field
                id="project-full-name"
                label={projectCopy.fields.fullName}
                value={draft.fullName}
                error={fieldErrors.fullName}
                autoComplete="name"
                required
                maxLength={120}
                onChange={(fullName) => onChange({ fullName })}
              />
              <Field
                id="project-email"
                label={projectCopy.fields.email}
                value={draft.email}
                error={fieldErrors.email}
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                onChange={(email) => onChange({ email })}
              />
            </div>
            <div className="project-form-row">
              <Field
                id="project-company"
                label={projectCopy.fields.company}
                value={draft.company}
                error={fieldErrors.company}
                autoComplete="organization"
                maxLength={160}
                onChange={(company) => onChange({ company })}
              />
              <Field
                id="project-phone"
                label={projectCopy.fields.phone}
                value={draft.phone}
                error={fieldErrors.phone}
                type="tel"
                autoComplete="tel"
                maxLength={40}
                onChange={(phone) => onChange({ phone })}
              />
            </div>
            <Field
              id="project-description"
              label={projectCopy.fields.description}
              value={draft.description}
              error={fieldErrors.description}
              required
              maxLength={3000}
              area
              onChange={(description) => onChange({ description })}
            />
            <p className="project-privacy-notice">
              {projectCopy.privacyNoticeBefore}
              <a href={projectCopy.privacyHref}>
                {projectCopy.privacyNoticeLinkLabel}
              </a>
              {projectCopy.privacyNoticeAfter}
            </p>
            {error ? (
              <p className="project-form-error" role="alert">
                {error}
              </p>
            ) : null}
            <div className="project-actions" data-align="form">
              <ProjectActionButton
                label={projectCopy.backLabel}
                direction="back"
                disabled={locked || submitting}
                onClick={onBack}
              />
              <ProjectActionButton
                label={
                  submitting
                    ? projectCopy.sendingLabel
                    : projectCopy.submitLabel
                }
                direction="next"
                variant="primary"
                type="submit"
                disabled={locked || submitting}
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
