import { AdminAppSidebar } from "@/components/admin-app-sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import AvatarDropDown from "@/components/avatar-drop-down";

import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "19rem",
        } as React.CSSProperties
      }
    >
      <AdminAppSidebar />
      <SidebarInset>
        <header className="flex border border-b-border rounded-xl mt-2 mr-2 ml-2 h-16 shrink-0 items-center gap-2 px-4 dark:bg-appBlack bg-appLightWhite">
          <SidebarTrigger className="-ml-1 text-appPurple" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <section className="w-full  flex gap-3 justify-end ">
            <div>
              <AvatarDropDown />
            </div>
          </section>
        </header>
        <main className="w-full h-full  p-3 rounded-md dark:bg-appBlack bg-appLightWhite">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
