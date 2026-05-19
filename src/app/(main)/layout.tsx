const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-full max-w-lg mx-auto w-full">
      {children}
    </div>
  );
};

export default MainLayout;
