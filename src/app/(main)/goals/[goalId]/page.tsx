import { GoalDetailContent } from "@/features/goal-detail/ui/GoalDetailContent";

const GoalDetailPage = async ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = await params;
  return <GoalDetailContent goalId={goalId} />;
};

export default GoalDetailPage;
