import type { InsightSection } from "./insightTypes";

export const financeBody: { intro: string[]; sections: InsightSection[] } = {
  intro: [
    "A business owner should be able to ask what has been invoiced, what has been paid and which records still need attention without searching through several message threads. That clarity starts with a routine for collecting and checking information. A polished report is useful only when the records behind it can be understood.",
    "This guide offers a practical way to organize bookkeeping conversations. It focuses on everyday records and review habits; the accounting treatment of a particular transaction depends on the business and its reporting requirements.",
  ],
  sections: [
    {
      heading: "Start with the documents",
      paragraphs: [
        "Collect sales invoices, supplier invoices, receipts and relevant account statements in a consistent location. Keep a useful connection between each transaction and its supporting document. The IRS describes supporting records such as invoices, receipts and deposit information as part of a business recordkeeping system; its guidance is written for US businesses and does not replace local requirements. [Read the source](https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep).",
        "Choose names that someone else can follow. A date, supplier or customer name, document type and reference number are usually more useful than a folder of files named scan. Record missing documents as open questions so they remain visible during the review.",
      ],
    },
    {
      heading: "Give the review an owner",
      paragraphs: [
        "Decide who collects information, who records it and who answers questions about unfamiliar transactions. These may be different people. The owner or operations contact often knows the reason for a purchase, while the bookkeeping team maintains the record.",
        "Set a review rhythm that fits the volume of activity. During each review, identify what is complete, what is waiting for clarification and what requires a specialist decision. Avoid silently guessing a category simply to remove an item from an unfinished list.",
      ],
    },
    {
      heading: "Compare records and resolve differences",
      paragraphs: [
        "Ask the person maintaining the books to explain how recorded activity is compared with account statements. When a difference appears, keep the question tied to the relevant date and document. Duplicate entries, missing information and timing differences need different responses.",
        "A correction should leave a clear explanation of what changed and why. The aim is a record that another responsible person can follow later, without needing the original conversation to make sense of it.",
      ],
    },
    {
      heading: "Ask questions the records can answer",
      paragraphs: [
        "A useful review can begin with a short list: which customer invoices remain open, which supplier bills are approaching their agreed payment dates, and which entries still need information? Check that the period and status of a report match the question being asked.",
        "Do not treat an amount invoiced, an amount collected and an accounting profit figure as interchangeable. Ask the accounting professional responsible for the books to explain the basis of each report and any limitations caused by incomplete records.",
      ],
    },
    {
      heading: "An illustrative example",
      paragraphs: [
        "Consider a small cleaning business serving several offices. The owner keeps a customer invoice register, while a colleague collects supply receipts. Before their regular bookkeeping review, they share the current registers, supporting files and a short list of unanswered questions.",
        "If a payment cannot be matched confidently to an invoice, the team records the uncertainty and checks with the owner. They do not mark every open invoice as settled just because money reached the bank. This fictional example shows a review habit rather than a promised financial result.",
      ],
    },
    {
      heading: "Bring a clear starting point",
      paragraphs: [
        "For an initial conversation with Verdechgroup's Finance & Accounting team, describe the business activity, the system currently used, the period needing attention and the reports you want to understand. Share sample document types through the agreed secure process rather than sending sensitive records to an unverified address.",
        "The first useful outcome is a clear picture of the work: what is available, what is missing, who can answer questions and what the next review should cover.",
      ],
    },
  ],
};
