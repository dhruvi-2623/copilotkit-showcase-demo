export type InitiativeStatus = "planning" | "in-progress" | "review" | "done";

export type Initiative = {
  id: string;
  title: string;
  status: InitiativeStatus;
  owner: string;
  priority: "low" | "medium" | "high";
};

export type DemoUser = {
  name: string;
  role: string;
  team: string;
};
