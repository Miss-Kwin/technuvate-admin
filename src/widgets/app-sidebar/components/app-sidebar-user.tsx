import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar";
import {
  BadgeCheckIcon,
  ChevronDoubleCloseIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function AppSidebarFooter() {
  return (
    <SidebarFooter className="p-3">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground flex items-center"
          >
            <Avatar>
              {/* <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" /> */}
              <AvatarFallback>TNV</AvatarFallback>
              {/* <AvatarBadge className="bg-green-600 dark:bg-green-800">
                <HugeiconsIcon icon={BadgeCheckIcon} />
              </AvatarBadge> */}
            </Avatar>
            <div className="flex flex-1 items-center justify-between">
              <p className="flex flex-col justify-center">
                <span className="text-sm font-medium leading-none">
                  TechNuVate
                </span>
                <span className="text-sm text-muted-foreground">Admin</span>
              </p>
              <HugeiconsIcon
                icon={ChevronDoubleCloseIcon}
                className="rotate-90"
              />
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}
