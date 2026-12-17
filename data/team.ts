export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  title: "Agent";
  isLead?: boolean;
}

export const TEAM: TeamMember[] = [
  {
    id: "syed-mubashar",
    name: "Syed Mubashar",
    initials: "SM",
    title: "Agent",
    isLead: true,
  },
  {
    id: "muhammad-usama-khan",
    name: "Muhammad Usama Khan",
    initials: "MU",
    title: "Agent",
  },
  {
    id: "syed-ahmad",
    name: "Syed Ahmad",
    initials: "SA",
    title: "Agent",
  },
];
