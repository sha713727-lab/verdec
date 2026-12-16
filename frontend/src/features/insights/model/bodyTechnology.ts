import type { InsightSection } from "./insightTypes";

export const technologyBody: { intro: string[]; sections: InsightSection[] } = {
  intro: [
    "A website should feel familiar when someone moves from a large monitor to a phone. The layout may change, but the company's language, priorities and interaction patterns should remain recognizable. Consistency comes from decisions that are shared across the site, not from making every page look identical.",
    "Begin with the tasks a visitor needs to complete. They may be learning about a service, comparing relevant information or starting a conversation. The design should help them understand where they are and what the next action will do, whatever screen they use.",
  ],
  sections: [
    {
      heading: "Define the pieces that repeat",
      paragraphs: [
        "Record the approved colors, typefaces, spacing rules, button treatments and navigation labels. Give each one a purpose. A color used for a primary action should have a clear role; a display typeface should have rules for headings rather than appearing unpredictably throughout body copy.",
        "Document a component's states as well as its default appearance. A link can be idle, hovered or focused. A menu can be open or closed. A form can contain an error. These states are part of the design and should receive the same attention as the opening desktop screen.",
      ],
    },
    {
      heading: "Keep structure and language coherent",
      paragraphs: [
        "Use headings to communicate the relationship between sections. Name destinations consistently and keep meaningful navigation in a predictable place. W3C's page structure guidance explains how appropriate regions and logically organized headings help people understand and navigate content. [Read the guidance](https://www.w3.org/WAI/tutorials/page-structure/).",
        "Visual changes should not scramble the underlying reading order. A two-column desktop section may become a vertical sequence on a phone, but its introduction still needs to precede the details that rely on it. Check the order with the content in place, not just with empty rectangles.",
      ],
    },
    {
      heading: "Design for the available width",
      paragraphs: [
        "A smaller screen often needs a different arrangement. A navigation row can become a labelled menu; a complex grid can become a clear sequence; supporting details can wrap onto another line. Keep the information available rather than hiding essential content to make a screenshot look cleaner.",
        "Test the point where a composition stops fitting. A long service name, a translated label or a larger text setting can expose problems that a short placeholder misses. Use actual sample copy early, including the longest heading and the most detailed navigation item.",
      ],
    },
    {
      heading: "Let movement explain interaction",
      paragraphs: [
        "Motion should follow a specific event and finish in a stable state. A short hover treatment can acknowledge a link. A scroll-linked accent can reinforce a section boundary. Avoid making the visitor wait for repeated effects before they can read or act.",
        "Document what happens when reduced motion is requested and when a browser cannot run an effect. Text, navigation and important images should remain available. The useful content must not depend on a decorative animation completing successfully.",
      ],
    },
    {
      heading: "An illustrative example",
      paragraphs: [
        "Imagine a company with four departments. On desktop, a broad service index gives each department a clear entry. On mobile, the same entries form a single ordered list with the same names and destinations. Their spacing changes, while the visitor's understanding of the company stays intact.",
        "This fictional example is a design scenario, not a claim about measured conversion results. Its success can be reviewed through concrete tasks: locating a service, reading its information and reaching the intended contact route.",
      ],
    },
    {
      heading: "Review the whole journey",
      paragraphs: [
        "Before calling a design complete, follow one ordinary journey with a mouse, a keyboard and a touch screen. Open the menu, move between pages, return to the index and check the content at a larger text size.",
        "For a conversation with Verdechgroup's Technology & Digital team, bring the current website, approved brand assets and the tasks visitors need to complete. Those inputs provide a clearer starting point than a collection of unrelated visual effects.",
      ],
    },
  ],
};
