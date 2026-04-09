export type Problem = {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  topic: string;
  link?: string;

  solved: boolean;
  solvedAt?: string;

  attempts: number;
  lastAttemptedAt?: string;

  notes?: string;

  pattern?: string;
};

export type Filters = {
  search: string;
  difficulty: "all" | "easy" | "medium" | "hard";
  status: "all" | "solved" | "unsolved";
  topic: string | "all";
};