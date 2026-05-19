"use client";

import { useRouter } from "next/navigation";
import { useWizardFlow } from "../model/useWizardFlow";
import { WizardHistory } from "./WizardHistory";
import { WizardStepGoal } from "./WizardStepGoal";
import { WizardStepMilestone } from "./WizardStepMilestone";
import { WizardStepAction } from "./WizardStepAction";
import { WizardStepComplete } from "./WizardStepComplete";
import { useGoalStore } from "@/entities/goal/model/store";
import { useMilestoneStore } from "@/entities/milestone/model/store";
import { useActionStore } from "@/entities/action/model/store";
import type { WizardGoalData, WizardMilestoneData, WizardActionData } from "../model/useWizardFlow";
import { useRef, useEffect } from "react";

export const GoalWizard = () => {
  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);

  const {
    currentStep, history, editingIndex, currentMilestoneIndex,
    submitGoal, submitMilestone, submitAction, addAnotherMilestone, editEntry,
  } = useWizardFlow();

  const addGoal = useGoalStore((s) => s.addGoal);
  const addMilestone = useMilestoneStore((s) => s.addMilestone);
  const addAction = useActionStore((s) => s.addAction);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentStep, history.length]);

  const handleFinish = () => {
    const goalEntry = history.find((e) => e.type === "goal");
    if (!goalEntry) return;

    const goalData = goalEntry.data as WizardGoalData;
    const goalId = addGoal(goalData.title, goalData.targetDate);

    const milestoneEntries = history.filter((e) => e.type === "milestone");
    const actionEntries = history.filter((e) => e.type === "action");

    milestoneEntries.forEach((entry, index) => {
      const mData = entry.data as WizardMilestoneData;
      const milestoneId = addMilestone(goalId, mData.title, mData.targetDate, index);

      const matchingAction = actionEntries.find((a) => a.milestoneIndex === entry.milestoneIndex);
      if (matchingAction) {
        const aData = matchingAction.data as WizardActionData;
        addAction(milestoneId, aData.title, aData.frequency, aData.frequencyUnit, aData.completionType, aData.completionTarget);
      }
    });

    router.push("/");
  };

  const getEditData = () => {
    if (editingIndex === null) return undefined;
    return history[editingIndex]?.data;
  };

  return (
    <div className="flex flex-col min-h-full p-4">
      <div className="flex-1 overflow-y-auto">
        <WizardHistory entries={history} onEdit={editEntry} />

        {currentStep === "goal" && (
          <WizardStepGoal initialData={getEditData() as WizardGoalData | undefined} onSubmit={submitGoal} />
        )}
        {currentStep === "milestone" && (
          <WizardStepMilestone milestoneIndex={currentMilestoneIndex} initialData={getEditData() as WizardMilestoneData | undefined} onSubmit={submitMilestone} />
        )}
        {currentStep === "action" && (
          <WizardStepAction initialData={getEditData() as WizardActionData | undefined} onSubmit={submitAction} />
        )}
        {currentStep === "complete" && (
          <WizardStepComplete onAddMilestone={addAnotherMilestone} onFinish={handleFinish} />
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
