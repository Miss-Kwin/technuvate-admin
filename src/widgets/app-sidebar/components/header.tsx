import Link from "next/link";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/shared/components/ui/sidebar";

export function SidebarHeaderContent() {
  return (
    <SidebarMenu>
      <SidebarMenuItem className="flex items-center gap-2">
        <SidebarMenuButton
          render={<Link href="/" aria-label="Technuvate dashboard" />}
          size="lg"
          className="h-auto min-w-0 gap-3 rounded-md px-0 py-1 hover:bg-transparent"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary font-heading text-sm font-bold text-sidebar-primary-foreground">
            T
          </span>
          <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5 group-data-[collapsible=icon]:hidden">
            <span className="truncate font-heading text-sm font-semibold leading-tight text-sidebar-foreground">Technuvate</span>
            <span className="truncate text-[11px] leading-tight text-sidebar-foreground/60">Admin workspace</span>
          </span>
        </SidebarMenuButton>
        <SidebarTrigger className="size-7 shrink-0 rounded-lg text-sidebar-foreground/65 hover:rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden" />
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
