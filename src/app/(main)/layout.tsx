import { TabBar } from "@/shared/ui/TabBar";
import { DataProvider } from "@/shared/providers/DataProvider";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-full max-w-lg mx-auto w-full pb-28">
      <DataProvider>
        {children}
      </DataProvider>
      <TabBar />
    </div>
  );
};

export default MainLayout;
