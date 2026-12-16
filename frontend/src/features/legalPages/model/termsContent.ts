import { legalParagraph as p } from "./legalBlocks";
import type { LegalPageDocument } from "./legalTypes";

export const termsDocument: LegalPageDocument = {
  route: "/terms-and-conditions",
  title: "Terms & Conditions",
  metaTitle: "Terms & Conditions",
  metaDescription:
    "Read Verdechgroup's website terms, service enquiry conditions and responsibilities.",
  h1Lead: "Terms &",
  h1Accent: "Conditions",
  intro:
    "These terms explain how you may use our website and how enquiries for Verdechgroup's business services are handled.",
  otherLegalLabel: "Privacy Policy",
  otherLegalHref: "/privacy-policy",
  sections: [
    {
      id: "about-these-terms",
      number: "01",
      title: "About these terms",
      blocks: [
        p(
          "This website is operated under the trading name Verdechgroup (\"Verdechgroup\", \"we\", \"us\" or \"our\"). The registered legal entity name and verified business address are pending owner verification and will be published when approved.",
        ),
        p(
          "These Terms & Conditions govern your use of this website and your interactions with us through its enquiry channels. By using the website, you agree to these website terms to the extent permitted by applicable law. If you do not agree, please discontinue use. These terms do not replace any separate written agreement for services. Nothing in them restricts rights that cannot lawfully be excluded or waived.",
        ),
      ],
    },
    {
      id: "our-services",
      number: "02",
      title: "Our services",
      blocks: [
        p(
          "Verdechgroup provides business support through three divisions: Truck Dispatch, Finance & Accounting, and Technology Services. The website describes our general capabilities. Actual service availability, deliverables, responsibilities, timelines and fees are subject to assessment and a separate written agreement.",
        ),
        p(
          "For truck dispatch, the scope of any dispatch assistance, carrier responsibilities and authority to act will be defined in the applicable service agreement. We do not guarantee loads, freight rates, revenue or carrier performance. For finance and accounting, the exact engagement and any professional qualifications or regulated activities must be expressly confirmed before work begins. General website information is not individualized tax, legal or investment advice. For technology services, the agreed specification, third-party dependencies, deliverables and acceptance process will govern the work.",
        ),
      ],
    },
    {
      id: "project-enquiries",
      number: "03",
      title: "Project enquiries and quotations",
      blocks: [
        p(
          "You may contact us or use the Start a Project form to select a service, indicate a budget and share details about your requirements. Please provide accurate information and ensure you have authority to share it. Do not submit confidential client records, payment card details, login credentials or other sensitive material through the general enquiry form.",
        ),
        p(
          "Submitting an enquiry does not create a service contract, reserve capacity, confirm a quotation or require payment. Budget ranges on the website are indicative only. A binding engagement requires a separately agreed written proposal, statement of work or service agreement. We may request additional information before confirming whether we can take on a project.",
        ),
      ],
    },
    {
      id: "fees-and-payment",
      number: "04",
      title: "Fees, payment and cancellation",
      blocks: [
        p(
          "Fees, taxes where applicable, billing currency, invoicing schedules, deposits, payment deadlines and any third-party costs will be set out in the relevant service agreement or quotation accepted by both parties.",
        ),
        p(
          "Cancellation, termination, refunds and any charges for work already completed will be governed by the applicable agreement and mandatory legal requirements. No website budget selection or enquiry submission constitutes a payment or acceptance of a non-refundable charge.",
        ),
      ],
    },
    {
      id: "client-responsibilities",
      number: "05",
      title: "Client responsibilities",
      blocks: [
        p(
          "If you engage our services, you are responsible for supplying accurate information, obtaining necessary permissions, providing agreed access and responding to reasonable requests needed to perform the work. The allocation of operational, regulatory, reporting and other responsibilities will be set out in the written engagement. Delays or incomplete information may affect the agreed schedule, subject to that agreement.",
        ),
      ],
    },
    {
      id: "acceptable-use",
      number: "06",
      title: "Acceptable website use",
      blocks: [
        p(
          "You must not use this website to conduct unlawful activity, impersonate another person or business, submit fraudulent or malicious material, attempt unauthorized access, disrupt the website, introduce harmful code or collect information in a way that violates applicable law or others' rights. You must not use our enquiry channels to send unsolicited spam or information you are not authorized to disclose.",
        ),
        p(
          "We may take reasonable steps to protect the website, its users and our systems from misuse, including restricting abusive access where appropriate and lawful.",
        ),
      ],
    },
    {
      id: "intellectual-property",
      number: "07",
      title: "Intellectual property",
      blocks: [
        p(
          "The Verdechgroup name, brand assets, website design, text and other website materials are owned by Verdechgroup or used with permission from their respective rights holders. You may view and use the website for legitimate informational and enquiry purposes. You may not reproduce, distribute or commercially exploit protected materials without authorization, except as permitted by law.",
        ),
        p(
          "Ownership, licensing and permitted use of project deliverables, client materials, third-party software and pre-existing intellectual property will be addressed in the relevant service agreement. Submitting an enquiry does not transfer ownership of your material to us.",
        ),
      ],
    },
    {
      id: "confidentiality-and-privacy",
      number: "08",
      title: "Confidentiality and privacy",
      blocks: [
        p(
          "Our ",
          { href: "/privacy-policy", label: "Privacy Policy" },
          " explains how personal information associated with website use and project enquiries is handled. Confidential business information and any special data-processing obligations for an engagement should be addressed in the applicable service agreement, confidentiality agreement or data-processing agreement. Do not send sensitive information through the general website enquiry form.",
        ),
      ],
    },
    {
      id: "third-party-services",
      number: "09",
      title: "Third-party websites and services",
      blocks: [
        p(
          "The website may link to external websites or refer to third-party tools. These providers operate under their own terms and policies. A link does not mean we control or endorse all content or practices of that provider. Responsibilities for third-party tools used in a paid engagement will be defined in the relevant agreement.",
        ),
      ],
    },
    {
      id: "website-availability",
      number: "10",
      title: "Website availability and information",
      blocks: [
        p(
          "We aim to keep our website useful and accurate, but general website content may change and the website may occasionally be unavailable or contain errors. Examples, service descriptions and indicative figures do not guarantee a specific commercial outcome. Please obtain written confirmation of the scope and terms relevant to your project before relying on them for a business decision.",
        ),
      ],
    },
    {
      id: "liability",
      number: "11",
      title: "Liability and legal rights",
      blocks: [
        p(
          "To the extent permitted by applicable law, Verdechgroup is not responsible for losses caused by unauthorized use of the website, reliance on general website information instead of an agreed professional engagement, or events outside our reasonable control. Any service-specific warranties, allocation of risk and liability limits must be addressed in the applicable written agreement.",
        ),
        p(
          "Nothing in these terms excludes or limits liability where doing so is prohibited by law, or overrides mandatory rights or remedies available to you. Additional jurisdiction-specific liability provisions will be published only after legal approval.",
        ),
      ],
    },
    {
      id: "changes-to-terms",
      number: "12",
      title: "Changes to these terms",
      blocks: [
        p(
          "We may update these website terms to reflect changes in our website, services or legal obligations. The updated version will identify its effective or revision date. Where notice is required, we will provide it as applicable. Changes to these website terms do not unilaterally amend an existing signed service agreement.",
        ),
      ],
    },
    {
      id: "governing-law",
      number: "13",
      title: "Governing law and disputes",
      blocks: [
        p(
          "If you have a concern about the website or an enquiry, please contact us so we can attempt to resolve it. Governing law and dispute forum for these website terms are pending owner and counsel approval and will be stated here when verified, without prejudice to any mandatory jurisdiction or legal rights. Disputes concerning a paid engagement are governed by the relevant service agreement and applicable law.",
        ),
      ],
    },
    {
      id: "contact-terms",
      number: "14",
      title: "Contact us",
      blocks: [
        p(
          "For questions about these Terms & Conditions, contact Verdechgroup by email at ",
          { href: "mailto:hello@vordec.com", label: "hello@vordec.com" },
          ". The registered entity name and postal address will be added when verified. You may also contact us through our Contact page.",
        ),
      ],
    },
  ],
};
