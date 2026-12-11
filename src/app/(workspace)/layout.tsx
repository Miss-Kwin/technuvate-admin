import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";
import { AppHeader } from "@/widgets/app-header";
import { AppSidebar } from "@/widgets/app-sidebar";
import React from "react";

export default function WorkspaceLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
      <SidebarProvider>
        <aside>
          <AppSidebar />
        </aside>
        <SidebarInset className="p-3">
          <header>
            <AppHeader />
          </header>
          <main>{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
