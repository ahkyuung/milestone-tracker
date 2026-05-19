export interface Goal {
  id: string;
  title: string;
  targetDate: string;
  createdAt: string;
  creatureType: string;
  creatureLevel: number;
}

export interface Milestone {
  id: string;
  goalId: string;
  title: string;
  targetDate: string;
  order: number;
  isCompleted: boolean;
  completedAt?: string;
  completionType: "weekly" | "total";
  completionTarget: number;
}

export interface Action {
  id: string;
  milestoneId: string;
  title: string;
  frequency: number;
  frequencyUnit: "week" | "day" | "month";
}

export interface ActionLog {
  id: string;
  actionId: string;
  date: string;
  completed: boolean;
  memo?: string;
}
