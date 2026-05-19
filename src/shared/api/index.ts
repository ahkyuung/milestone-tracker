import { apiClient } from "./client";
import type { Goal, Milestone, Action, ActionLog } from "../types";

export const api = {
  goals: {
    getAll: () => apiClient.get<Goal[]>("/goals"),
    create: (goal: Goal) => apiClient.post<Goal>("/goals", goal),
    update: (id: string, data: Partial<Goal>) => apiClient.patch<Goal>(`/goals/${id}`, data),
    delete: (id: string) => apiClient.delete(`/goals/${id}`),
  },
  milestones: {
    getAll: () => apiClient.get<Milestone[]>("/milestones"),
    getByGoalId: (goalId: string) => apiClient.get<Milestone[]>(`/milestones?goalId=${goalId}`),
    create: (milestone: Milestone) => apiClient.post<Milestone>("/milestones", milestone),
    update: (id: string, data: Partial<Milestone>) => apiClient.patch<Milestone>(`/milestones/${id}`, data),
    delete: (id: string) => apiClient.delete(`/milestones/${id}`),
  },
  actions: {
    getAll: () => apiClient.get<Action[]>("/actions"),
    getByMilestoneId: (milestoneId: string) => apiClient.get<Action[]>(`/actions?milestoneId=${milestoneId}`),
    create: (action: Action) => apiClient.post<Action>("/actions", action),
    update: (id: string, data: Partial<Action>) => apiClient.patch<Action>(`/actions/${id}`, data),
    delete: (id: string) => apiClient.delete(`/actions/${id}`),
  },
  logs: {
    getAll: () => apiClient.get<ActionLog[]>("/logs"),
    getByActionId: (actionId: string) => apiClient.get<ActionLog[]>(`/logs?actionId=${actionId}`),
    create: (log: ActionLog) => apiClient.post<ActionLog>("/logs", log),
    update: (id: string, data: Partial<ActionLog>) => apiClient.patch<ActionLog>(`/logs/${id}`, data),
    delete: (id: string) => apiClient.delete(`/logs/${id}`),
  },
};
