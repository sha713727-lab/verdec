import "server-only";

export function getEnquiryWebhookUrl(): string | null {
  const value = process.env.CONTACT_ENQUIRY_WEBHOOK_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}
