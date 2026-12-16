import type { InsightSection } from "./insightTypes";

export const dispatchBody: { intro: string[]; sections: InsightSection[] } = {
  intro: [
    "Dispatch coordination involves information moving between people throughout the day. A location changes, a document is requested or an appointment needs clarification. When updates live only in separate calls and messages, the next person must reconstruct the situation before they can respond.",
    "A useful coordination routine makes the current position easy to find. It records what has been confirmed, what remains uncertain and who is responsible for the next action. This article focuses on communication and handovers rather than route planning or regulatory instructions.",
  ],
  sections: [
    {
      heading: "Keep a current job record",
      paragraphs: [
        "Choose one place for the working record of each job. Include a clear reference, the relevant contacts, confirmed locations and appointments, document links and the latest status. Record the time of a significant update so the team can distinguish current information from an earlier plan.",
        "Separate confirmed details from items awaiting a reply. If a requested appointment has not been acknowledged, label it accordingly. An uncertain detail should not look identical to a verified instruction simply because both appear on the same screen.",
      ],
    },
    {
      heading: "Name the next action",
      paragraphs: [
        "A status such as pending is incomplete without context. State what is pending, who is handling it and when the record should next be checked. This helps another coordinator continue the conversation without repeating the entire discovery process.",
        "Use a small set of shared labels with clear meanings. Too many similar statuses make the system harder to read. A short explanation beside each label is often more useful than introducing another color that different colleagues interpret differently.",
      ],
    },
    {
      heading: "Make changes easy to trace",
      paragraphs: [
        "When important information changes, record the revised detail and the source of the update. Keep the relevant history instead of overwriting every earlier note. The team should be able to explain why the current plan differs from the original one.",
        "Decide which changes need direct acknowledgement. Adding a note to a shared record does not necessarily mean the responsible person has seen it. Use the agreed communication channel and record the response when the change affects the next step.",
      ],
    },
    {
      heading: "Build a short handover",
      paragraphs: [
        "At a shift change, highlight active work, open questions and upcoming actions. Link back to the current record rather than creating a second competing version. The receiving person should be able to identify which items need attention first and whom to contact.",
        "Keep the handover factual. A note saying that a contact has not replied is more useful than an assumption about why. Record an escalation contact and the agreed next check where one exists, without making commitments outside the team's authority.",
      ],
    },
    {
      heading: "An illustrative example",
      paragraphs: [
        "Imagine a coordinator receives a request to confirm an unloading appointment. The current record contains the original request and contact details, but no acknowledgement. The coordinator marks the confirmation as outstanding, notes the latest attempt to contact the facility and assigns the follow-up to the next shift.",
        "The incoming colleague can see what has already happened and continue from that point. This is a fictional communication example. It does not prescribe driving hours, promise a delivery outcome or replace the carrier's operating and safety procedures.",
      ],
    },
    {
      heading: "Review the routine with the people using it",
      paragraphs: [
        "Ask coordinators which questions they repeatedly have to ask. Those questions can reveal a missing field, unclear responsibility or a document that is difficult to find. Adjust the process around the work instead of requiring long notes that nobody has time to maintain.",
        "For an initial discussion with Verdechgroup's Truck Dispatch team, explain the existing coordination process, typical handovers and the information that is hardest to track. A specific example helps define the support required and the boundaries of responsibility before work begins.",
      ],
    },
  ],
};
