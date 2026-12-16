import type { InsightSection } from "./insightTypes";

export const featureBody: { intro: string[]; sections: InsightSection[] } = {
  intro: [
    "A team can have good people, useful software and plenty of activity while still struggling to answer a simple question: what happens next? An enquiry arrives in one inbox, the requirements live in a chat, and the person preparing the response is working from an older document. Everyone is busy, but the work has no clear path.",
    "Before choosing another tool, describe that path. A useful business system begins with a specific result, a person responsible for the next action and a shared understanding of what completion looks like. Software can support those decisions. It cannot make them on the team's behalf.",
  ],
  sections: [
    {
      heading: "Begin with one result",
      paragraphs: [
        "Replace a broad ambition such as improving operations with something a colleague can recognize. For example: every new enquiry should reach the right department with enough information to prepare a useful first response. This tells the team where the work begins and what a successful handover contains.",
        "Write down what falls outside that first change as well. A new enquiry process does not need to solve every reporting, staffing and billing problem at once. A smaller boundary makes it easier to test the process and understand whether the change is helping.",
      ],
    },
    {
      heading: "Follow the work between people",
      paragraphs: [
        "List the stages from the customer's first message to the agreed next step. For each stage, record the information received, the decision made, the person responsible and the output passed forward. Include the awkward cases: incomplete details, an unavailable colleague or a request that touches two departments.",
        "The handover deserves particular attention. A message saying that a customer needs help is less useful than a short record containing their goal, relevant constraints, confirmed details and outstanding questions. The receiving person should not have to reconstruct the conversation before they can act.",
      ],
    },
    {
      heading: "Keep one current record",
      paragraphs: [
        "Decide where the accepted information lives. It might be a shared work board, a customer record or a structured document. The format matters less than having a clear owner and a reliable way to find the latest version.",
        "Use the same names for stages across the team. If pending means awaiting a customer response in one place and awaiting an internal review elsewhere, the label hides the next action. A short explanation beside each status can prevent that ambiguity.",
      ],
    },
    {
      heading: "Test the routine before adding automation",
      paragraphs: [
        "Run the process manually with a small set of ordinary requests. Notice where people ask for clarification, repeat data entry or skip a field. These moments show where the process needs a clearer question, a different responsibility or fewer steps.",
        "An automation should have a defined input, an expected output and a person who can resolve exceptions. Start with repetitive actions that the team already understands. Keep a way to identify failures instead of assuming that a successful configuration means every future request will work.",
      ],
    },
    {
      heading: "An illustrative example",
      paragraphs: [
        "Imagine a small service business receiving a request for a website and ongoing digital support. One person records the business goal, existing website, intended features and target launch period. Technology reviews the build requirements; operations confirms who will maintain the site after launch. A shared note records what each team needs before a proposal can be prepared.",
        "This is an example, not a reported Verdechgroup client result. Its useful detail is the handover: the customer has one conversation to follow, while each specialist receives the information needed for their part.",
      ],
    },
    {
      heading: "Make the next step visible",
      paragraphs: [
        "End every review by recording the next action, its owner and the date for checking progress. Keep a brief note of decisions that change the scope. Revisit the routine when the work changes rather than allowing an old process to become an obstacle.",
        "For a first discussion with Verdechgroup, bring one real workflow that feels difficult to manage. A clear example gives the relevant team a practical place to start.",
      ],
    },
  ],
};
