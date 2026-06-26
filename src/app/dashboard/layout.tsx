import Sidebar, { MobileSidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#060612] flex">
      <Sidebar />
      <MobileSidebar />
      <main className="flex-1 lg:ml-60 min-h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
