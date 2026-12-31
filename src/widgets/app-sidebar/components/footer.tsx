"use client";

import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { ChevronDoubleCloseIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/shared/components/ui/sidebar";
import { useAuthStore } from "@/shared/stores/auth.store";
import { FooterDropdown } from "./footer-dropdown";
import { RoleBadge } from "@/shared/components/role-badge";

export function SidebarFooterContent() {
  const user = useAuthStore((state) => state.user);
  const { state } = useSidebar();

  return (
    <>
      <SidebarSeparator className="mx-auto w-[calc(100%-1rem)]" />
      <SidebarMenuItem>
        <SidebarMenu>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="focus:border-none!"
              render={
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-full">
                    {/* <AvatarImage src={avatar} /> */}
                    <AvatarFallback>
                      {user?.firstName && user?.lastName
                        ? `${user.firstName.charAt(0).toLocaleUpperCase()}${user.lastName.charAt(0).toLocaleUpperCase()}`
                        : "TN"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">
                      {user?.displayName
                        ? `${user.displayName}`
                        : "No Display Name"}
                    </span>
                    {user?.role && <RoleBadge role={user?.role} />}
                  </div>
                  <HugeiconsIcon
                    icon={ChevronDoubleCloseIcon}
                    className="rotate-90 size-4 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden"
                  />
                </SidebarMenuButton>
              }
            ></DropdownMenuTrigger>

            <FooterDropdown sidebarState={state} user={user} />
          </DropdownMenu>
        </SidebarMenu>
      </SidebarMenuItem>
    </>
  );
}
