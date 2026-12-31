"use client";

import Link from "next/link";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/shared/components/ui/dropdown-menu";
import type { AuthUser } from "@/shared/types/user.types";
import { toast } from "@/shared/components/toast";
import { FOOTER_LINKS } from "../constants/footer-links.constants";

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
      className={`min-w-56 rounded-lg border border-border bg-sidebar text-sidebar-foreground shadow-none ring-0 ${sidebarState === "collapsed" ? "ml-2" : ""}`}
    >
      <DropdownMenuGroup>
        <DropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarFallback className="rounded-lg">
                {initials ?? "TN"}
              </AvatarFallback>
            </Avatar>
            <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
              <span className="truncate text-xs font-medium">
                {user?.displayName || "John Doe"}
              </span>
              <span className="truncate text-xs">{user?.email}</span>
            </div>
          </div>
        </DropdownMenuLabel>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />

      <DropdownMenuGroup>
        {FOOTER_LINKS.map((link) => (
          <DropdownMenuItem
            key={link.href}
            render={<Link href={link.href} />}
            className="font-medium"
          >
            {link.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuGroup>
      <DropdownMenuItem
        variant="destructive"
        className="font-medium"
        onClick={handleLogoutClick}
      >
        Log out
      </DropdownMenuItem>
    </DropdownMenuContent>
  );
}
