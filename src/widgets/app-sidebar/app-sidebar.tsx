import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/shared/components/ui/sidebar";
import { SidebarHeaderContent } from "./components/header";
import { SidebarNavigation } from "./components/navigation";
import { SidebarUser } from "./components/user";

export function AppSidebar() {
  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="[&_[data-slot=sidebar-inner]]:bg-sidebar [&_[data-slot=sidebar-inner]]:text-sidebar-foreground"
    >
      <SidebarHeader className="px-4 pb-5 pt-5">
        <SidebarHeaderContent />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNavigation />
      </SidebarContent>
      <SidebarFooter className="p-3">
        <SidebarUser />
      </SidebarFooter>
    </Sidebar>
  );
}
