"use client";

import { Toaster } from "sonner";

export function SiteToaster() {
  return (
    <Toaster
      position="bottom-right"
      duration={4200}
      gap={10}
      offset={{ bottom: 24, right: 24 }}
      mobileOffset={{ bottom: 16, left: 12, right: 12 }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-start gap-3 rounded border border-outline-variant/60 bg-obsidian-deep/95 p-4 font-manrope text-on-surface shadow-2xl backdrop-blur-md md:max-w-sm",
          icon: "mt-0.5 shrink-0 text-primary",
          content: "flex min-w-0 flex-1 flex-col gap-1",
          title:
            "font-bodoni text-base/[22px] font-medium tracking-[-0.1px] text-on-surface",
          description:
            "font-manrope text-[12px]/[18px] font-normal tracking-[0.15px] text-on-surface-variant",
        },
      }}
    />
  );
}
