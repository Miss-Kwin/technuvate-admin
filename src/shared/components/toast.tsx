"use client";

import * as React from "react";
import {
  Toast as ToastPrimitive,
  type ToastObject,
} from "@base-ui/react/toast";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { cn } from "cn";

export type ToastColor =
  | "pink"
  | "purple"
  | "orange"
  | "magenta"
  | "yellow"
  | "red"
  | "green";

export interface ToastCta {
  label: string;
  onClick: () => void;
}

export interface CustomToastOptions {
  icon: IconSvgElement;
  title: string;
  description?: string;
  cta?: ToastCta;
  color: ToastColor;
  timeout?: number;
}

interface ToastData {
  icon: IconSvgElement;
  color: ToastColor;
  cta?: ToastCta;
}

const iconColors: Record<ToastColor, string> = {
  pink: "bg-pink-500 text-white",
  purple: "bg-violet-500 text-white",
  orange: "bg-orange-500 text-white",
  magenta: "bg-fuchsia-600 text-white",
  yellow: "bg-yellow-400 text-yellow-950",
  red: "bg-rose-500 text-white",
  green: "bg-green-500 text-white",
};

const toastManager = ToastPrimitive.createToastManager<ToastData>();

export const toast = {
  add: ({
    icon,
    title,
    description,
    cta,
    color,
    timeout,
  }: CustomToastOptions) =>
    toastManager.add({
      title,
      description,
      timeout,
      data: { icon, color, cta },
    }),
};

function ToastItem({
  toastItem,
  onAction,
}: {
  toastItem: ToastObject<ToastData>;
  onAction: () => void;
}) {
  const data = toastItem.data;

  return (
    <ToastPrimitive.Root
      toast={toastItem}
      className={cn(
        "pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-top rounded-full border-0 bg-card text-card-foreground shadow-none ring-0 outline-none",
        "[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))] data-limited:opacity-0 data-starting-style:[transform:translateY(-150%)]",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)] data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
      )}
    >
      <ToastPrimitive.Content className="flex min-h-12 items-center gap-2 px-3 py-2">
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full [&_svg]:size-3.5",
            iconColors[data?.color ?? "purple"],
          )}
          aria-hidden="true"
        >
          {data?.icon && <HugeiconsIcon icon={data.icon} />}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
          <ToastPrimitive.Title className="truncate text-sm font-medium" />
          {toastItem.description && (
            <ToastPrimitive.Description className="line-clamp-2 text-xs text-muted-foreground" />
          )}
        </div>
        {data?.cta && (
          <button
            type="button"
            onClick={() => {
              data.cta?.onClick();
              onAction();
            }}
            className="shrink-0 rounded-full px-2 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {data.cta.label}
          </button>
        )}
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  );
}

function ToastList() {
  const { toasts, close } = ToastPrimitive.useToastManager<ToastData>();

  return toasts.map((toastItem) => (
    <ToastItem
      key={toastItem.id}
      toastItem={toastItem}
      onAction={() => close(toastItem.id)}
    />
  ));
}

export function Toaster({ children, ...props }: ToastPrimitive.Provider.Props) {
  return (
    <ToastPrimitive.Provider toastManager={toastManager} {...props}>
      {children}
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport className="pointer-events-none fixed top-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 outline-none">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
