"use client";

import { useState, useCallback } from "react";

export type WizardStepType = "goal" | "milestone" | "action" | "complete";

export interface WizardGoalData {
  title: string;
  targetDate: string;
}

export interface WizardMilestoneData {
  title: string;
  targetDate: string;
}

export interface WizardActionData {
  title: string;
  frequency: number;
  frequencyUnit: "week" | "day" | "month";
  completionType: "weekly" | "total";
  completionTarget: number;
}

export interface WizardEntry {
  type: WizardStepType;
  data: WizardGoalData | WizardMilestoneData | WizardActionData;
  milestoneIndex?: number;
}

export const useWizardFlow = () => {
  const [currentStep, setCurrentStep] = useState<WizardStepType>("goal");
  const [history, setHistory] = useState<WizardEntry[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [currentMilestoneIndex, setCurrentMilestoneIndex] = useState(0);

  const submitGoal = useCallback((data: WizardGoalData) => {
    setHistory((prev) => {
      const existing = prev.findIndex((e) => e.type === "goal");
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { type: "goal", data };
        return updated;
      }
      return [...prev, { type: "goal", data }];
    });
    setEditingIndex(null);
    setCurrentStep("milestone");
  }, []);

  const submitMilestone = useCallback((data: WizardMilestoneData) => {
    const milestoneIndex = currentMilestoneIndex;
    setHistory((prev) => {
      if (editingIndex !== null) {
        const updated = [...prev];
        updated[editingIndex] = { type: "milestone", data, milestoneIndex };
        return updated;
      }
      return [...prev, { type: "milestone", data, milestoneIndex }];
    });
    setEditingIndex(null);
    setCurrentStep("action");
  }, [currentMilestoneIndex, editingIndex]);

  const submitAction = useCallback((data: WizardActionData) => {
    const milestoneIndex = currentMilestoneIndex;
    setHistory((prev) => {
      if (editingIndex !== null) {
        const updated = [...prev];
        updated[editingIndex] = { type: "action", data, milestoneIndex };
        return updated;
      }
      return [...prev, { type: "action", data, milestoneIndex }];
    });
    setEditingIndex(null);
    setCurrentStep("complete");
  }, [currentMilestoneIndex, editingIndex]);

  const addAnotherMilestone = useCallback(() => {
    setCurrentMilestoneIndex((prev) => prev + 1);
    setCurrentStep("milestone");
  }, []);

  const editEntry = useCallback((index: number) => {
    const entry = history[index];
    if (!entry) return;
    setEditingIndex(index);
    setCurrentStep(entry.type);
  }, [history]);

  const totalSteps = 3 + currentMilestoneIndex * 2;
  const completedSteps = history.length;

  return {
    currentStep,
    history,
    editingIndex,
    currentMilestoneIndex,
    totalSteps,
    completedSteps,
    submitGoal,
    submitMilestone,
    submitAction,
    addAnotherMilestone,
    editEntry,
  };
};
