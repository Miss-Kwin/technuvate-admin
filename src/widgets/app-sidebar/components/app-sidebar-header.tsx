import Link from "next/link";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar";

export function AppSidebarHeader() {
  return (
    <SidebarHeader className="p-3">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            render={<Link href="/" aria-label="Technuvate dashboard" />}
            size="lg"
            className="gap-3 px-2"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-sm font-bold text-primary-foreground">
              T
            </span>
            <span className="min-w-0 flex-1 truncate font-heading text-base font-semibold group-data-[collapsible=icon]:hidden">
              Technuvate
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}
