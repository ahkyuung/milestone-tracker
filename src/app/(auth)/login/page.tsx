const LoginPage = () => {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Milestone Tracker</h1>
        <p className="text-gray-500 mb-8">목표를 향한 여정을 시작하세요</p>
        <button className="px-6 py-3 bg-black text-white rounded-lg font-medium" disabled>
          Google로 로그인 (준비 중)
        </button>
      </div>
    </main>
  );
};

export default LoginPage;
