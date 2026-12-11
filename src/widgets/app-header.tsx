"use client";

import { Button } from "@/shared/components/ui/button";
import { useSidebar } from "@/shared/components/ui/sidebar";
import {
  SidebarLeft01Icon,
  SidebarRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

export const AppHeader = () => {
  const { toggleSidebar, open } = useSidebar();
  return (
    <div>
      <Button
        size={"lg"}
        variant={"secondary"}
        onClick={() => toggleSidebar()}
        className={"text-4xl!"}
      >
        <HugeiconsIcon
          icon={open ? SidebarLeft01Icon : SidebarRight01Icon}
          size={20}
        />
      </Button>
    </div>
  );
};
