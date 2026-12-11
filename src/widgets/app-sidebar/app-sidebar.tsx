import { Sidebar, SidebarContent } from "@/shared/components/ui/sidebar";
import { AppSidebarHeader } from "./components/app-sidebar-header";
import { AppSidebarNavigation } from "./components/app-sidebar-navigation";
import { AppSidebarFooter } from "./components/app-sidebar-user";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <AppSidebarHeader />
      <SidebarContent>
        <AppSidebarNavigation />
      </SidebarContent>
      <AppSidebarFooter />
    </Sidebar>
  );
}
