"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/shared/utils/query-client";
import { useAuthStore } from "@/shared/stores/auth.store";
import { Loading } from "@/shared/components/loading";
import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";
import { AppHeader } from "@/widgets/app-header";
import { AppSidebar } from "@/widgets/app-sidebar";

export default function WorkspaceLayout({ children }: LayoutProps<"/">) {
  const pathname = usePathname();
  const isAuthRoute = pathname.startsWith("/auth");
  const queryClient = getQueryClient();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthRoute && !isLoading && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [isAuthRoute, isAuthenticated, isLoading, router]);

  return (
    <QueryClientProvider client={queryClient}>
      {isAuthRoute ? (
        children
      ) : isLoading ? (
        <Loading />
      ) : !isAuthenticated ? null : (
        <div>
          <SidebarProvider>
            <aside>
              <AppSidebar />
            </aside>
            <SidebarInset className="p-3">
              <header>
                <AppHeader />
              </header>
              <main>{children}</main>
            </SidebarInset>
          </SidebarProvider>
        </div>
      )}
    </QueryClientProvider>
  );
}
