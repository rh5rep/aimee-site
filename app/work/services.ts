export type ServiceId = "workshops" | "one-on-one" | "workflow-design" | "implementation";

type Service = {
  id: ServiceId;
  title: string;
  indexLabel: string;
  contactLabel: string;
  description: string;
  homeTask?: string;
  homeReply?: string;
};

export const workshopService = {
  id: "workshops",
  title: "Hands-on AI workshops",
  indexLabel: "Team workshops",
  contactLabel: "Plan a team workshop",
  description: "Bring a customer email, weekly report, or draft. We’ll try it with AI, check the result, and save steps and checks your team can reuse.",
  homeTask: "How should we answer this customer?",
  homeReply: "Draft a reply, check it against the request, and save the steps.",
} satisfies Service;

export const services: Service[] = [
  workshopService,
  {
    id: "one-on-one",
    title: "One-on-one coaching",
    indexLabel: "One-on-one coaching",
    contactLabel: "Ask about coaching",
    description: "Work through a draft or another task with one of us. Leave with checks you can use next time.",
    homeTask: "Can you help me untangle this draft?",
    homeReply: "Work through a passage together and save the checks for your next draft.",
  },
  {
    id: "workflow-design",
    title: "Team workflow design",
    indexLabel: "Workflow design",
    contactLabel: "Talk through a workflow",
    description: "Show us a handoff that gets stuck. We’ll prototype one step, then your team can test it and compare the review effort with your current process.",
    homeTask: "Do we have to rebuild this report every Friday?",
    homeReply: "Draft from your tracker and handoff notes. Try the same steps next Friday.",
  },
  {
    id: "implementation",
    title: "Workflow implementation",
    indexLabel: "Implementation",
    contactLabel: "Discuss an implementation",
    description: "We build the step that held up in the trial, test it on examples you can share, and document how to run, check, and maintain it.",
  },
];
