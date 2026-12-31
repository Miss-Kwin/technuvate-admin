import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/shared/components/ui/sidebar";
import { SidebarHeaderContent } from "./components/header";
import { SidebarNavigation } from "./components/navigation";
import { SidebarFooterContent } from "./components/footer";

export function AppSidebar() {
  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="[&_[data-slot=sidebar-inner]]:bg-sidebar [&_[data-slot=sidebar-inner]]:text-sidebar-foreground"
    >
      <SidebarHeader className="border-b border-sidebar-border px-3 py-3 group-data-[collapsible=icon]:px-1.5">
        <SidebarHeaderContent />
      </SidebarHeader>
      <SidebarContent className="py-2">
        <SidebarNavigation />
      </SidebarContent>
      <SidebarFooter className="px-3 pb-3 pt-0 group-data-[collapsible=icon]:px-1.5">
        <SidebarFooterContent />
      </SidebarFooter>
    </Sidebar>
  );
}
