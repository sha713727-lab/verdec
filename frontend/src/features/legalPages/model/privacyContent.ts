import { legalList, legalParagraph as p } from "./legalBlocks";
import type { LegalPageDocument } from "./legalTypes";

export const privacyDocument: LegalPageDocument = {
  route: "/privacy-policy",
  title: "Privacy Policy",
  metaTitle: "Privacy Policy",
  metaDescription:
    "Learn how Verdechgroup handles personal information, project enquiries and privacy choices.",
  h1Lead: "Privacy",
  h1Accent: "Policy",
  intro:
    "This policy explains how Verdechgroup handles personal information when you visit our website, contact us or submit a project enquiry.",
  otherLegalLabel: "Terms & Conditions",
  otherLegalHref: "/terms-and-conditions",
  sections: [
    {
      id: "who-we-are",
      number: "01",
      title: "Who we are",
      blocks: [
        p(
          "This website is operated under the trading name Verdechgroup. The registered legal entity name, verified business address, and formal privacy role for website and enquiry data are pending owner verification and will be published when approved. You can reach us at ",
          { href: "mailto:hello@vordec.com", label: "hello@vordec.com" },
          ".",
        ),
        p(
          "This policy covers website visitors, prospective clients and people who communicate with us about our services. If we process personal information on behalf of a client during an engagement, the applicable contract and any data-processing terms will govern that processing. This website policy does not replace those terms.",
        ),
      ],
    },
    {
      id: "information-you-provide",
      number: "02",
      title: "Information you provide",
      blocks: [
        p(
          "When you contact us or submit the Start a Project form, you may provide:",
        ),
        legalList(
          ["Your full name and email address."],
          ["Company name and phone number, if supplied."],
          [
            "Selected service, indicative budget range and budget currency.",
          ],
          [
            "Project description and other information you choose to include in your communications.",
          ],
        ),
        p(
          "We use this information to understand your requirements and respond to you. Providing information is voluntary, but without sufficient contact and project details we may be unable to respond or assess the enquiry. Please do not include payment card details, passwords, government identification numbers, sensitive personal records or confidential third-party records in the general enquiry form.",
        ),
      ],
    },
    {
      id: "website-information",
      number: "03",
      title: "Information collected through the website",
      blocks: [
        p(
          "Automatically collected technical information (such as server or security logs, IP addresses, device or browser details, timestamps, requested pages, referrers and error events) is pending verification against the live hosting and logging configuration. Categories that are not actually collected will not be claimed here once that inventory is confirmed.",
        ),
      ],
    },
    {
      id: "how-we-use-information",
      number: "04",
      title: "How we use information",
      blocks: [
        p(
          "We handle information submitted through our enquiry channels to review your request, communicate with you, assess whether our services meet your needs and prepare a proposal where appropriate. If an engagement proceeds, information may also be used to arrange and administer the agreed services, subject to the applicable agreement and privacy disclosures.",
        ),
        p(
          "Additional purposes such as website security, troubleshooting, administration or legal recordkeeping will be listed here only after they are confirmed as actually carried out. Advertising or remarketing purposes are not added by default.",
        ),
      ],
    },
    {
      id: "reasons-for-processing",
      number: "05",
      title: "Reasons for processing",
      blocks: [
        p(
          "Where the law requires a legal basis for handling personal information, we rely on the basis appropriate to the specific purpose and circumstances. A purpose-by-purpose legal basis table will be published after counsel review for the applicable jurisdictions.",
        ),
        p(
          "Where processing relies on consent, you may withdraw that consent using the relevant preference control or by contacting us, without affecting processing that was lawful before withdrawal.",
        ),
      ],
    },
    {
      id: "information-sharing",
      number: "06",
      title: "Who we share information with",
      blocks: [
        p(
          "Internal access roles and external recipient categories (for example hosting, email, CRM, security or IT support providers and professional advisers) will be described here once the processing map is verified. We do not insert unsupported claims about sale of data.",
        ),
        p(
          "We do not require you to submit client financial records or other sensitive project information through this general enquiry form. Any additional information required for a service engagement should be exchanged through an agreed appropriate channel.",
        ),
      ],
    },
    {
      id: "cookies",
      number: "07",
      title: "Cookies and similar technologies",
      blocks: [
        p(
          "Cookies and similar technologies can support website features, security, preferences and, where used, measurement. An actual cookie and storage inventory (name, provider, purpose, duration, category and choice mechanism) is pending technical audit. Optional analytics or advertising technology is not enabled by default on these pages.",
        ),
        p(
          "You may also manage cookies using your browser settings; some essential website features may not function if their required storage is disabled. A preference control will be linked here only when a real consent manager is in place.",
        ),
      ],
    },
    {
      id: "international-processing",
      number: "08",
      title: "International processing",
      blocks: [
        p(
          "Countries or regions where information is hosted, accessed or transferred—including by staff and providers—will be stated after the processing map is verified, together with any required transfer safeguards.",
        ),
      ],
    },
    {
      id: "retention",
      number: "09",
      title: "How long information is kept",
      blocks: [
        p(
          "Retention periods or criteria for enquiries that do not proceed, client correspondence, technical or security logs, cookies, backups and related categories will be published after owner approval. Universal invented periods are not used.",
        ),
      ],
    },
    {
      id: "information-security",
      number: "10",
      title: "Protecting information",
      blocks: [
        p(
          "We apply access restrictions and transmission and storage controls appropriate to the enquiry data we collect, as implemented in the current stack. Absolute security guarantees and unverified certifications are not claimed.",
        ),
        p(
          "No method of transmitting or storing information can be guaranteed completely secure. Please contact us if you believe information you have shared through the website may have been exposed or misused.",
        ),
      ],
    },
    {
      id: "privacy-rights",
      number: "11",
      title: "Your privacy rights and choices",
      blocks: [
        p(
          "Depending on the laws that apply to your information and the circumstances, you may have rights to request access to personal information, correction, deletion, restriction of processing, portability or objection to certain processing. Where consent is the basis for processing, you may be able to withdraw it. Where applicable, you may also have the right to opt out of certain uses of information or lodge a complaint with a competent supervisory authority.",
        ),
        p(
          "To exercise an applicable right, contact ",
          { href: "mailto:hello@vordec.com", label: "hello@vordec.com" },
          ". We may need to verify your identity and assess your request under applicable law. Local disclosures, response timeframes and authority details will be added when verified. Not all listed rights apply in every jurisdiction.",
        ),
      ],
    },
    {
      id: "marketing",
      number: "12",
      title: "Marketing communications",
      blocks: [
        p(
          "An enquiry is not a request to receive unrelated promotional communications. We may respond to your enquiry and send communications needed to discuss it. Enquiry contacts are not added to marketing lists unless a separately approved marketing system and disclosure are introduced.",
        ),
      ],
    },
    {
      id: "children",
      number: "13",
      title: "Children's information",
      blocks: [
        p(
          "This website is intended for business enquiries rather than use by children. If you believe a child has submitted personal information through our website, please contact us so we can review the situation and take appropriate action in accordance with applicable law.",
        ),
      ],
    },
    {
      id: "external-links",
      number: "14",
      title: "External links",
      blocks: [
        p(
          "Our website may contain links to third-party websites, including business or social platforms. Their handling of personal information is governed by their own privacy policies. Please review the relevant provider's policy before sharing information through its website.",
        ),
      ],
    },
    {
      id: "policy-changes",
      number: "15",
      title: "Changes to this policy",
      blocks: [
        p(
          "We may revise this Privacy Policy when our website, processing activities or applicable requirements change. The effective and last-updated dates will identify the approved version. We will provide any additional notice or obtain consent where required by law.",
        ),
      ],
    },
    {
      id: "contact-privacy",
      number: "16",
      title: "Contact and complaints",
      blocks: [
        p(
          "If you have questions about this policy or how your information is handled, or wish to exercise an applicable privacy right, contact Verdechgroup at ",
          { href: "mailto:hello@vordec.com", label: "hello@vordec.com" },
          ". The registered entity name, postal address, and any required data-protection officer or supervisory-authority details will be published when verified.",
        ),
      ],
    },
  ],
};
