import { TabBar } from "@/shared/ui/TabBar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-full max-w-lg mx-auto w-full pb-28">
      {children}
      <TabBar />
    </div>
  );
};

export default MainLayout;
