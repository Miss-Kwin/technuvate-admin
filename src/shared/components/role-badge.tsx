import { Badge } from "@/shared/components/ui/badge";

export function RoleBadge({ role }: { role: string }) {
  return (
    <Badge
      variant="secondary"
      className="h-5 border border-sidebar-border bg-sidebar-accent px-2 text-sidebar-accent-foreground"
    >
      {role}
    </Badge>
  );
}
