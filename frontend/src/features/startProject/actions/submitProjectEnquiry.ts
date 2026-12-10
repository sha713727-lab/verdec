"use server";

import { projectBudgetConfig } from "@/features/startProject/model/projectBudgetConfig";
import type {
  ProjectDraft,
  ProjectSubmitResult,
} from "@/features/startProject/model/projectTypes";
import { validateProjectDraft } from "@/features/startProject/model/validateProjectDraft";
import { getEnquiryWebhookUrl } from "@/features/startProject/server/enquiryWebhookConfig";
import { backendPublicJson } from "@/shared/server/backendFetch";

export async function submitProjectEnquiry(
  draft: ProjectDraft,
): Promise<ProjectSubmitResult> {
  const validated = validateProjectDraft(draft);
  if (!validated.ok) return validated;

  const payload = {
    service: draft.service,
    interestedService: draft.service,
    budgetId: draft.budgetId,
    budgetCurrency: draft.budgetCurrency || projectBudgetConfig.currency,
    fullName: draft.fullName.trim(),
    contactName: draft.fullName.trim(),
    email: draft.email.trim(),
    contactEmail: draft.email.trim(),
    company: draft.company.trim(),
    phone: draft.phone.trim(),
    contactPhone: draft.phone.trim(),
    description: draft.description.trim(),
    requirements: draft.description.trim(),
    source: "start-a-project",
    title: `${draft.service || "Project"} enquiry`,
  };

  const crm = await backendPublicJson<{ ok: boolean; leadId?: string }>(
    "/api/v1/public/inquiries",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  if (!crm.ok) {
    const webhook = getEnquiryWebhookUrl();
    if (!webhook) {
      return {
        ok: false,
        message:
          "The enquiry could not be delivered. Your details are still here — try again shortly.",
      };
    }
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });
      if (!response.ok) {
        return {
          ok: false,
          message:
            "The enquiry could not be delivered. Your details are still here — try again shortly.",
        };
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        message:
          "The enquiry could not be delivered. Your details are still here — try again shortly.",
      };
    }
  }

  const webhook = getEnquiryWebhookUrl();
  if (webhook) {
    void fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    }).catch(() => undefined);
  }

  return { ok: true };
}
