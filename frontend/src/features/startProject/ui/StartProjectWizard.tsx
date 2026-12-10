"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef, useState, useTransition } from "react";

import { submitProjectEnquiry } from "@/features/startProject/actions/submitProjectEnquiry";
import { useProjectWizardMotion } from "@/features/startProject/hooks/useProjectWizardMotion";
import {
  projectBudgetConfig,
  type ProjectBudgetId,
} from "@/features/startProject/model/projectBudgetConfig";
import { projectCopy } from "@/features/startProject/model/projectCopy";
import {
  emptyProjectDraft,
  type ProjectDraft,
  type ProjectService,
  type ProjectStep,
} from "@/features/startProject/model/projectTypes";
import { validateProjectDraft } from "@/features/startProject/model/validateProjectDraft";

import { BudgetStep } from "./BudgetStep";
import { DetailsStep } from "./DetailsStep";
import { ServiceStep } from "./ServiceStep";
import { SuccessStep } from "./SuccessStep";
import "./projectLegal.css";
import "./projectWizard.css";

const STEP_STATUS: Record<ProjectStep, string> = {
  service: "Step 1 of 3: Service",
  budget: "Step 2 of 3: Budget",
  details: "Step 3 of 3: Details",
  success: "Enquiry received",
};

export function StartProjectWizard() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState<ProjectStep>("service");
  const [draft, setDraft] = useState<ProjectDraft>(() => emptyProjectDraft());
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();

  useProjectWizardMotion(rootRef, step);

  const go = useCallback((next: ProjectStep) => {
    setLocked(true);
    window.setTimeout(() => {
      setStep(next);
      setLocked(false);
    }, 100);
  }, []);

  const selectService = (service: ProjectService) => {
    if (locked) return;
    setDraft((current) => {
      const same = current.service === service;
      return {
        ...current,
        service,
        budgetId: same ? current.budgetId : null,
      };
    });
    go("budget");
  };

  const selectBudget = (budgetId: ProjectBudgetId) => {
    if (locked || !draft.service) return;
    setDraft((current) => ({
      ...current,
      budgetId,
      budgetCurrency: projectBudgetConfig.currency,
    }));
    go("details");
  };

  const patchDraft = (patch: Partial<ProjectDraft>) => {
    setDraft((current) => ({ ...current, ...patch }));
  };

  const submit = () => {
    if (locked || isPending) return;
    const local = validateProjectDraft(draft);
    if (!local.ok) {
      setError(local.message);
      setFieldErrors(local.fieldErrors ?? {});
      const first = Object.keys(local.fieldErrors ?? {})[0];
      if (first) {
        document.getElementById(`project-${camelToId(first)}`)?.focus();
      }
      return;
    }
    setError(null);
    setFieldErrors({});
    startTransition(async () => {
      const result = await submitProjectEnquiry(draft);
      if (!result.ok) {
        setError(result.message);
        setFieldErrors(result.fieldErrors ?? {});
        return;
      }
      setDraft(emptyProjectDraft());
      setStep("success");
    });
  };

  return (
    <div className="project-page" ref={rootRef}>
      <main className="project-main" id="main">
        <p className="project-status" role="status" aria-live="polite">
          {STEP_STATUS[step]}
        </p>
        <section className="project-panel" data-step={step}>
          {step === "service" ? (
            <ServiceStep
              selected={draft.service}
              locked={locked}
              onSelect={selectService}
              onBack={() => router.push("/contact")}
              onContinue={() => {
                if (draft.service) go("budget");
              }}
            />
          ) : null}
          {step === "budget" ? (
            <BudgetStep
              selected={draft.budgetId}
              locked={locked}
              onSelect={selectBudget}
              onBack={() => go("service")}
            />
          ) : null}
          {step === "details" ? (
            <DetailsStep
              draft={draft}
              locked={locked}
              submitting={isPending}
              error={error}
              fieldErrors={fieldErrors}
              onChange={patchDraft}
              onBack={() => {
                setError(null);
                setFieldErrors({});
                go("budget");
              }}
              onSubmit={submit}
            />
          ) : null}
          {step === "success" ? <SuccessStep /> : null}
        </section>
        <nav className="project-legal" aria-label="Legal">
          <a href={projectCopy.termsHref}>{projectCopy.termsLabel}</a>
          <a href={projectCopy.privacyHref}>{projectCopy.privacyLabel}</a>
        </nav>
      </main>
    </div>
  );
}

function camelToId(field: string): string {
  switch (field) {
    case "fullName":
      return "full-name";
    default:
      return field;
  }
}
