import type { IconSvgElement } from "@hugeicons/react";
import type { ADMIN_ROUTE_GROUPS } from "../constants/nav.constants";

export type AdminRole = "ADMIN" | "WRITER";

interface NavRouteBase {
  readonly id: string;
  readonly label: string;
  readonly icon: IconSvgElement;
  readonly roles?: readonly AdminRole[];
}

export interface NavRouteLink extends NavRouteBase {
  readonly href: string;
  readonly external?: boolean;
  readonly children?: never;
}

// A child has the same shape as a link, so it cannot have children
export type NavRouteChild = NavRouteLink;

export interface NavRouteParent extends NavRouteBase {
  readonly children: readonly NavRouteChild[];
  readonly href?: never;
  readonly external?: never;
}

export type NavRoute = NavRouteLink | NavRouteParent;

export interface NavRouteGroup {
  readonly id: string;
  readonly groupLabel: string;
  readonly routes: readonly NavRoute[];
}

// Types inferred from the constant
export type AdminRouteGroup = (typeof ADMIN_ROUTE_GROUPS)[number];
export type AdminRoute = AdminRouteGroup["routes"][number];

type ChildrenOf<T> = T extends { children: readonly (infer C)[] } ? C : never;

export type AdminHref = Extract<
  AdminRoute | ChildrenOf<AdminRoute>,
  { href: string }
>["href"];
