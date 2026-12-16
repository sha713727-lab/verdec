import type { ProjectService } from "./projectTypes";

export const projectPageMeta = {
  title: "Start a Project",
  description:
    "Start a Verdechgroup project enquiry — choose a service, budget range, and share project details.",
} as const;

export const projectServiceLabels: Record<ProjectService, string> = {
  "truck-dispatch": "Truck Dispatch",
  "finance-accounting": "Finance & Accounting",
  "technology-services": "Technology Services",
};

export const projectCopy = {
  serviceHeading:
    "What can we help you build? Choose the service your project needs.",
  budgetHeading: "What budget range are you considering?",
  detailsEyebrow: "Start a project",
  detailsHeadingLine1: "Share a few details",
  detailsHeadingLine2: "about your project.",
  viewWorkLabel: "VIEW OUR WORK →",
  viewWorkHref: "/insights",
  backLabel: "GO BACK",
  continueLabel: "CONTINUE",
  submitLabel: "SUBMIT",
  sendingLabel: "SENDING…",
  successTitle: "Thank you. Your enquiry has been received.",
  successBackLabel: "Back to Contact",
  fields: {
    fullName: "Full Name",
    email: "Email",
    company: "Company",
    phone: "Phone",
    description: "Description",
  },
  privacyNoticeBefore: "We'll use the information you provide to review your enquiry and respond to you. Read our ",
  privacyNoticeLinkLabel: "Privacy Policy",
  privacyNoticeAfter: " to learn more.",
  privacyHref: "/privacy-policy",
  termsLabel: "Terms & Conditions",
  termsHref: "/terms-and-conditions",
  privacyLabel: "Privacy Policy",
} as const;
