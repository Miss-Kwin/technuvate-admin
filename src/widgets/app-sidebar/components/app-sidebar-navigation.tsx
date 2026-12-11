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
      <SidebarMenuSubButton render={link} isActive={active}>
        {icon}
        <span>{route.label}</span>
      </SidebarMenuSubButton>
    );
  }

  return (
    <SidebarMenuButton render={link} isActive={active} tooltip={route.label}>
      {icon}
      <span>{route.label}</span>
    </SidebarMenuButton>
  );
}

export function AppSidebarNavigation() {
  const pathname = usePathname();

  return (
    <SidebarContent>
      <nav aria-label="Main navigation">
        {ADMIN_ROUTE_GROUPS.map((group) => {
          const routes = group.routes.filter((route) => hasAccess(route));

          if (routes.length === 0) {
            return null;
          }

          return (
            <SidebarGroup key={group.id}>
              <SidebarGroupLabel>{group.groupLabel}</SidebarGroupLabel>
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
                            tooltip={route.label}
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
    </SidebarContent>
  );
}
