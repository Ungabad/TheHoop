export const organization = {
  name: "The Hoop",
  serviceArea: "King County, Washington",
  email: "hello@thehoop.org",
  // TODO: Replace the placeholder contact details and verify the service-area language.
};

// TODO: Replace these working summaries and value descriptions with the exact approved
// mission, vision, about, and values copy from "Shareable of The Hoop.docx".
export const mission =
  "We walk alongside young people, adults, and families with culturally responsive mentorship, restorative practices, and pathways to stability and opportunity.";

export const about =
  "The Hoop builds early, relationship-based support for youth and young adults, connecting people with trusted community partners and practical opportunities. Together, we work to address challenges before they deepen and reduce unnecessary involvement with justice and legal systems.";

export const vision =
  "A community where every person is met with dignity, supported through relationship, invited into accountability, and given room to restore and grow.";

export const values = [
  {
    name: "Healing",
    description:
      "We create space for people to be heard, reconnect, and move forward with care.",
    accent: "rust",
    symbol: "01",
  },
  {
    name: "Accountability",
    description:
      "We support honest reflection, responsibility, and meaningful repair.",
    accent: "slate",
    symbol: "02",
  },
  {
    name: "Opportunity",
    description:
      "We open doors to education, employment, stability, and possibility.",
    accent: "ochre",
    symbol: "03",
  },
  {
    name: "Community",
    description:
      "We build belonging through trusted relationships and shared care.",
    accent: "ivory",
    symbol: "04",
  },
  {
    name: "Empowerment",
    description:
      "We honor each person's strengths, voice, and capacity to shape their future.",
    accent: "amber",
    symbol: "05",
  },
] as const;

export const programs = [
  {
    number: "01",
    title: "Culturally Responsive Mentorship",
    description:
      "Build steady, affirming relationships that honor each person's identity, strengths, and goals.",
  },
  {
    number: "02",
    title: "Restorative Practices & Circles",
    description:
      "Create space for listening, accountability, repair, and renewed connection.",
  },
  {
    number: "03",
    title: "Education, Employment & Stability Pathways",
    description:
      "Connect people with practical next steps toward learning, work, and everyday stability.",
  },
  {
    number: "04",
    title: "Family & Community Partner Network",
    description:
      "Coordinate support with families, schools, agencies, and trusted community partners.",
  },
] as const;
