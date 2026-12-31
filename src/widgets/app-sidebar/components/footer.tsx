"use client";

import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { useAuthStore } from "@/shared/stores/auth.store";
import { ChevronDoubleCloseIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function SidebarFooterContent() {
  const user = useAuthStore((state) => state.user);
  const initials = user
    ? `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase()
    : "TN";

  return (
    <div className="flex items-center gap-3 border-t border-sidebar-border px-2 pt-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
      <Avatar className="size-9 shrink-0">
        <AvatarFallback className="bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-1 group-data-[collapsible=icon]:hidden">
        {user?.firstName && user.lastName && (
          <span className="truncate text-sm font-semibold leading-tight text-sidebar-foreground">
            {`${user?.firstName} ${user?.lastName.slice(0, 1)}.`}
          </span>
        )}
        {user?.role && (
          <span className="truncate text-xs leading-tight text-sidebar-foreground/65">
            {user?.role}
          </span>
        )}
      </div>
      <HugeiconsIcon
        icon={ChevronDoubleCloseIcon}
        className="rotate-90 size-4 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden"
      />
    </div>
  );
}
