import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/shared/components/ui/avatar";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar";
import { ChevronDoubleCloseIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function SidebarUser() {
  return (
    <SidebarMenu className="border-t border-sidebar-border pt-3">
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="h-12 gap-3 rounded-lg px-2 text-sidebar-foreground hover:rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[state=open]:rounded-lg data-[state=open]:bg-sidebar-accent"
        >
          <Avatar className="size-9">
            <AvatarFallback className=" bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground">
              TN
            </AvatarFallback>
            {/* <AvatarBadge className="border-sidebar bg-success" /> */}
          </Avatar>
          <span className="flex min-w-0 flex-1 flex-col items-start gap-1 group-data-[collapsible=icon]:hidden">
            <span className="truncate text-xs font-semibold leading-none text-sidebar-foreground">
              TechNuVate
            </span>
            <span className="truncate text-[11px] leading-none text-sidebar-foreground/60">
              Administrator
            </span>
          </span>
          <HugeiconsIcon
            icon={ChevronDoubleCloseIcon}
            className="rotate-90 size-4 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden"
          />
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
