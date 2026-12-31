"use client";

import Link from "next/link";
import {
  InformationCircleIcon,
  LogoutCircle02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/shared/components/ui/dropdown-menu";
import { toast } from "@/shared/components/toast";
import { FOOTER_LINKS } from "../constants/footer-links.constants";
import { AuthUser } from "@/features/auth";

interface FooterDropdownProps {
  user: AuthUser | null;
  sidebarState: "expanded" | "collapsed";
}

export function FooterDropdown({ user, sidebarState }: FooterDropdownProps) {
  const initials =
    user?.firstName && user.lastName
      ? `${user.firstName.charAt(0).toLocaleUpperCase()}${user.lastName.charAt(0).toLocaleUpperCase()}`
      : null;

  const handleLogoutClick = () => {
    toast.add({
      icon: InformationCircleIcon,
      color: "purple",
      title: "Logout is not available yet",
      description: "The logout action has not been connected.",
    });
  };

  return (
    <DropdownMenuContent
      side="bottom"
      align="end"
      sideOffset={15}
      className={`min-w-64 rounded-3xl border border-border bg-sidebar p-2 text-sidebar-foreground shadow-none ring-0 ${sidebarState === "collapsed" ? "ml-2" : ""}`}
    >
      <DropdownMenuGroup>
        <DropdownMenuLabel className="p-0 font-normal">
          <div className="flex min-w-0 items-center gap-3 px-2 py-2 text-left text-sm">
            <Avatar className="size-10 rounded-full">
              <AvatarFallback className="rounded-full">
                {initials ?? "TN"}
              </AvatarFallback>
            </Avatar>
            <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
              <span className="truncate text-sm font-semibold">
                {user?.displayName || "John Doe"}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {user?.email}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-2" />

      <DropdownMenuGroup>
        {FOOTER_LINKS.map((link) => (
          <DropdownMenuItem
            key={link.href}
            render={<Link href={link.href} />}
            className="min-h-10 gap-3 px-3 text-sm font-medium"
          >
            <HugeiconsIcon icon={link.icon} className="size-4" />
            {link.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuGroup>
      <DropdownMenuItem
        className="min-h-10 gap-3 px-3 text-sm font-medium"
        onClick={handleLogoutClick}
      >
        <HugeiconsIcon icon={LogoutCircle02Icon} className="size-4" />
        Log out
      </DropdownMenuItem>
    </DropdownMenuContent>
  );
}
