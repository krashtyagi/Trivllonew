import React from "react";
import { cn } from "@/lib/utils";

export function DiscoveryBackdrop({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-clip", className)}>
      {/* Zero-height sticky wrapper: slides up with carousels, locks full-screen at top: 0, clips cleanly at the end of the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 h-0 w-full overflow-visible"
      >
        <div className="relative h-screen w-full overflow-hidden">
          <div
            className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat blur-[6px]"
            style={{
              backgroundImage: `url('/hotels/main_page_bg.png')`,
            }}
          />

          {/* Soft wash blended into the page bg-background color */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/68 via-background/84 to-background/95" />

          {/* Subtle architectural layout lines so the canvas feels structured without visual clutter */}
          <div
            className="absolute inset-0 opacity-[0.38] dark:opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(12, 57, 38, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(12, 57, 38, 0.06) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage:
                "radial-gradient(ellipse 92% 75% at 50% 25%, black 40%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 92% 75% at 50% 25%, black 40%, transparent 100%)",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

export default DiscoveryBackdrop;
