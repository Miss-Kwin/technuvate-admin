import {
  AccountSetting01Icon,
  AppWindowIcon,
  BookOpen02Icon,
  BoxesIcon,
  Calendar01Icon,
  DashboardCircleIcon,
  ListTodoIcon,
  NewsIcon,
  Trolley01Icon,
  UserGroup02Icon,
} from "@hugeicons/core-free-icons";
import type { NavRouteGroup } from "../types/nav.types";

export const ADMIN_ROUTE_GROUPS = [
  {
    id: "platform",
    groupLabel: "Platform",
    routes: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: DashboardCircleIcon,
        href: "/",
      },
      {
        id: "posts",
        label: "Posts",
        icon: BookOpen02Icon,
        href: "/posts",
      },
      { id: "events", label: "Events", href: "/events", icon: Calendar01Icon },
      {
        id: "user-management",
        label: "User Management",
        icon: AccountSetting01Icon,
        roles: ["ADMIN"],
        children: [
          {
            id: "team",
            label: "Team Members",
            href: "/team",
            icon: UserGroup02Icon,
            roles: ["ADMIN"],
          },
        ],
      },
    ],
  },

  {
    id: "store",
    groupLabel: "Store",
    routes: [
      { id: "products", label: "Products", href: "/products", icon: BoxesIcon },
      { id: "orders", label: "Orders", href: "/orders", icon: Trolley01Icon },
      {
        id: "waitlist",
        label: "Waitlist",
        href: "/waitlist",
        icon: ListTodoIcon,
      },
    ],
  },
  {
    id: "site",
    groupLabel: "Site",
    routes: [
      {
        id: "blog",
        label: "View Blog",
        href: "https://technuvate.com/blog",
        icon: NewsIcon,
        external: true,
      },
      {
        id: "website",
        label: "Main Website",
        href: "https://technuvate.com",
        icon: AppWindowIcon,
        external: true,
      },
    ],
  },
] as const satisfies readonly NavRouteGroup[];
