"use client";

import { Button } from "@/shared/components/ui/button";
import { LogoWordMark } from "@/shared/components/logo";
import { useSidebar } from "@/shared/components/ui/sidebar";
import {
  SidebarLeft01Icon,
  SidebarRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function SidebarHeaderContent() {
  const { open, toggleSidebar } = useSidebar();

  return (
    <div className="flex min-h-10 items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center">
      <LogoWordMark className="truncate group-data-[collapsible=icon]:hidden" />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        title={open ? "Collapse sidebar" : "Expand sidebar"}
        onClick={toggleSidebar}
        className="size-9 shrink-0 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <HugeiconsIcon
          icon={open ? SidebarLeft01Icon : SidebarRight01Icon}
          strokeWidth={2}
        />
      </Button>
    </div>
  );
}
