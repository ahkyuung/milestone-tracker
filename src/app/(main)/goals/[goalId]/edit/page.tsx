import { GoalEditContent } from "@/features/goal-edit/ui/GoalEditContent";

const GoalEditPage = async ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = await params;
  return <GoalEditContent goalId={goalId} />;
};

export default GoalEditPage;
