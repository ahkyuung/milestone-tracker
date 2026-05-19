const GoalDetailPage = async ({ params }: { params: Promise<{ goalId: string }> }) => {
  const { goalId } = await params;

  return (
    <main className="flex-1 p-4">
      <h1 className="text-2xl font-bold mb-4">목표 상세</h1>
      <p className="text-gray-500">Goal ID: {goalId}</p>
    </main>
  );
};

export default GoalDetailPage;
