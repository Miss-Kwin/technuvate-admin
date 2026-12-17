"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/shared/components/ui/sidebar";
import { ADMIN_ROUTE_GROUPS } from "../constants/nav.constants";
import type { AdminRole, NavRoute, NavRouteLink } from "../types/nav.types";

function hasAccess(route?: NavRoute, role?: AdminRole) {
  // return !route.roles || (role !== undefined && route.roles.includes(role));

  return true;
}

function isCurrentRoute(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

function RouteLink({
  route,
  active,
  child = false,
}: {
  route: NavRouteLink;
  active: boolean;
  child?: boolean;
}) {
  const link = (
    <Link
      href={route.href}
      target={route.external ? "_blank" : undefined}
      rel={route.external ? "noreferrer" : undefined}
      aria-current={active ? "page" : undefined}
    />
  );
  const icon = <HugeiconsIcon icon={route.icon} strokeWidth={2} />;

  if (child) {
    return (
      <SidebarMenuSubButton
        render={link}
        isActive={active}
        className="rounded-full hover:rounded-full hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:rounded-full data-active:bg-sidebar-primary/15 data-active:text-sidebar-primary [&>svg]:text-sidebar-primary"
      >
        {icon}
        <span>{route.label}</span>
      </SidebarMenuSubButton>
    );
  }

  return (
    <SidebarMenuButton
      render={link}
      isActive={active}
      tooltip={{
        children: route.label,
        className:
          "rounded-full bg-primary text-primary-foreground [&_[data-slot=tooltip-arrow]]:bg-primary [&_[data-slot=tooltip-arrow]]:fill-primary",
      }}
      className="h-9 gap-3 rounded-full px-2.5 text-[13px] text-sidebar-foreground/75 hover:rounded-full hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:rounded-full data-active:bg-sidebar-primary data-active:text-sidebar-primary-foreground data-active:hover:bg-sidebar-primary data-active:hover:text-sidebar-primary-foreground"
    >
      {icon}
      <span>{route.label}</span>
    </SidebarMenuButton>
  );
}

export function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      {ADMIN_ROUTE_GROUPS.map((group) => {
        const routes = group.routes.filter((route) => hasAccess(route));

        if (routes.length === 0) {
          return null;
        }

        return (
          <SidebarGroup key={group.id} className="px-3 py-2">
            <SidebarGroupLabel className="h-7 px-2 text-[11px] font-medium text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden">
              {group.groupLabel}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {routes.map((route) => {
                  if ("children" in route) {
                    const children = route.children.filter((child) =>
                      hasAccess(child),
                    );

                    if (children.length === 0) {
                      return null;
                    }

                    const childIsActive = children.some((child) =>
                      isCurrentRoute(pathname, child.href),
                    );

                    return (
                      <SidebarMenuItem key={route.id}>
                        <SidebarMenuButton
                          type="button"
                          isActive={childIsActive}
                          tooltip={{
                            children: route.label,
                            className:
                              "rounded-full bg-primary text-primary-foreground [&_[data-slot=tooltip-arrow]]:bg-primary [&_[data-slot=tooltip-arrow]]:fill-primary",
                          }}
                          className="h-9 gap-3 rounded-full px-2.5 text-[13px] text-sidebar-foreground/75 hover:rounded-full hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:rounded-full data-active:bg-sidebar-primary data-active:text-sidebar-primary-foreground data-active:hover:bg-sidebar-primary data-active:hover:text-sidebar-primary-foreground"
                        >
                          <HugeiconsIcon icon={route.icon} strokeWidth={2} />
                          <span>{route.label}</span>
                        </SidebarMenuButton>
                        <SidebarMenuSub>
                          {children.map((child) => (
                            <SidebarMenuSubItem key={child.id}>
                              <RouteLink
                                route={child}
                                active={isCurrentRoute(pathname, child.href)}
                                child
                              />
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </SidebarMenuItem>
                    );
                  }

                  return (
                    <SidebarMenuItem key={route.id}>
                      <RouteLink
                        route={route}
                        active={
                          !("external" in route && route.external) &&
                          isCurrentRoute(pathname, route.href)
                        }
                      />
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        );
      })}
    </nav>
  );
}
