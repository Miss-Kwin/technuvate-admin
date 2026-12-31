"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronDownIcon } from "@hugeicons/core-free-icons";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/shared/components/ui/sidebar";
import { ADMIN_ROUTE_GROUPS } from "../constants/nav.constants";
import type {
  AdminRole,
  NavRoute,
  NavRouteLink,
  NavRouteParent,
} from "../types/nav.types";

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
        className="h-9 rounded-md pl-3 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground [&>svg]:text-sidebar-primary"
      >
        {icon}
        <span className="group-data-[collapsible=icon]:hidden">
          {route.label}
        </span>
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
      className="h-10 gap-3 rounded-md px-3 text-sm text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-semibold data-active:text-sidebar-accent-foreground group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
    >
      {icon}
      <span className="group-data-[collapsible=icon]:hidden">
        {route.label}
      </span>
    </SidebarMenuButton>
  );
}

function ExpandableRoute({
  route,
  pathname,
}: {
  route: NavRouteParent;
  pathname: string;
}) {
  const { setOpen: setSidebarOpen, state: sidebarState } = useSidebar();
  const [open, setOpen] = useState(false);
  const children = route.children.filter((child) => hasAccess(child));
  const childIsActive = children.some((child) =>
    isCurrentRoute(pathname, child.href),
  );
  const isOpen = open || childIsActive;

  if (children.length === 0) {
    return null;
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        type="button"
        isActive={childIsActive}
        aria-expanded={isOpen}
        aria-controls={`${route.id}-submenu`}
        onClick={() => {
          if (sidebarState === "collapsed") {
            setSidebarOpen(true);
            setOpen(true);
            return;
          }

          setOpen((wasOpen) => !wasOpen);
        }}
        tooltip={{
          children: route.label,
          className:
            "rounded-full bg-primary text-primary-foreground [&_[data-slot=tooltip-arrow]]:bg-primary [&_[data-slot=tooltip-arrow]]:fill-primary",
        }}
        className="h-10 gap-3 rounded-md px-3 text-sm text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-semibold data-active:text-sidebar-accent-foreground group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
      >
        <HugeiconsIcon icon={route.icon} strokeWidth={2} />
        <span className="group-data-[collapsible=icon]:hidden">
          {route.label}
        </span>
        <span className="ml-auto flex size-6 shrink-0 items-center justify-center text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
          <HugeiconsIcon
            icon={ChevronDownIcon}
            className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
          />
        </span>
      </SidebarMenuButton>
      {isOpen && (
        <SidebarMenuSub id={`${route.id}-submenu`}>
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
      )}
    </SidebarMenuItem>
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
          <SidebarGroup
            key={group.id}
            className="py-3 group-data-[collapsible=icon]:px-1"
          >
            <SidebarGroupLabel className="h-8 px-3 text-[10px] font-light tracking-wide uppercase text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
              {group.groupLabel}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {routes.map((route) => {
                  if ("children" in route) {
                    return (
                      <ExpandableRoute
                        key={route.id}
                        route={route}
                        pathname={pathname}
                      />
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
