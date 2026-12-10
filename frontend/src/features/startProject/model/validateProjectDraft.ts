import { isProjectBudgetId } from "./projectBudgetConfig";
import {
  isProjectService,
  type ProjectDraft,
  type ProjectSubmitResult,
} from "./projectTypes";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s().-]{0,40}$/;

export function validateProjectDraft(
  draft: ProjectDraft,
): ProjectSubmitResult {
  const fieldErrors: Record<string, string> = {};

  if (!draft.service || !isProjectService(draft.service)) {
    return {
      ok: false,
      message: "Select a service before submitting.",
    };
  }
  if (!draft.budgetId || !isProjectBudgetId(draft.budgetId)) {
    return {
      ok: false,
      message: "Select a budget range before submitting.",
    };
  }

  const fullName = draft.fullName.trim();
  const email = draft.email.trim();
  const company = draft.company.trim();
  const phone = draft.phone.trim();
  const description = draft.description.trim();

  if (!fullName) fieldErrors.fullName = "Full name is required.";
  else if (fullName.length > 120) {
    fieldErrors.fullName = "Full name must be 120 characters or fewer.";
  }

  if (!email) fieldErrors.email = "Email is required.";
  else if (email.length > 254 || !EMAIL_RE.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (company.length > 160) {
    fieldErrors.company = "Company must be 160 characters or fewer.";
  }

  if (phone && (!PHONE_RE.test(phone) || phone.length > 40)) {
    fieldErrors.phone = "Enter a valid phone number.";
  }

  if (!description) fieldErrors.description = "Description is required.";
  else if (description.length > 3000) {
    fieldErrors.description =
      "Description must be 3000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return { ok: true };
}
