"use client";

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Home, Search, Percent, History, User } from "lucide-react";
import { RouterPush } from "../RouterPush";
import { useCurrentUser } from "@/services/hotel/querys";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useQueryState } from "nuqs";
import { toast } from "sonner";

export function MobileNavWrapper({ isMobile, content }: { isMobile: boolean, content: React.ReactNode }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.split('/')[1] === 'book' || pathname.split('/')[1] === 'booknow') {
      setHidden(true);
    } else {
      setHidden(false);
    }
  }, [pathname]);

  if (!isMobile) return null;

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "100%" }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed bottom-0 left-0 right-0 z-[100]",
        "bg-white/92 dark:bg-zinc-950/92 backdrop-blur-xl",
        "border-t border-black/[0.06] dark:border-white/[0.08]",
        "px-2 pb-[env(safe-area-inset-bottom)]",
        "shadow-[0_-1px_2px_rgba(15,23,42,0.04),0_-8px_24px_-6px_rgba(15,23,42,0.10)] dark:shadow-[0_-6px_24px_rgba(0,0,0,0.5)]"
      )}
    >
      {content}
    </motion.nav>
  );
}

export const PersistentHeader = ({ children }: { children: React.ReactNode }) => {
  const { scrollY } = useScroll();
  const [isPastTop, setIsPastTop] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 80) {
      setIsPastTop(true);
    } else {
      setIsPastTop(false);
    }
  });

  return (
    <motion.nav
      initial={{ y: "-100%", opacity: 0 }}
      variants={{
        visible: {
          y: 0,
          opacity: 1
        },
        hidden: {
          y: "-100%",
          opacity: 0
        },
      }}
      animate={isPastTop ? "visible" : "hidden"}
      transition={{
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1]
      }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] rounded-b-md",
        "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm",
        "border-b border-zinc-200 dark:border-zinc-800",
        "shadow-md px-6 py-3 "
      )}
    >
      {children}
    </motion.nav>
  );
};

export function BottomNav() {
  const { data: user } = useCurrentUser();
  const pathname = usePathname();
  const router = useRouter();
  const isMobile = useIsMobile();
  const isLoggedIn = !!user?.data;
  const iconSize = 20;
  const isActive = (path: string) => pathname === path;
  const [tab, setTab] = useQueryState("tab", {
    defaultValue: "/",
    shallow: true,
  });

  const isBookingTab =
    pathname.includes("/profile") &&
    (tab === "all" || tab === "active" || tab === "cancelled" || tab === "completed");

  return (
    <nav className="flex items-center justify-around w-full max-w-lg mx-auto h-14 px-4">
      {/* 1. Home Button */}
      <IndividualNavButton
        active={isActive("/")}
        label="Home"
        icon={Home}
        onClick={() => RouterPush(router, "/")}
        size={iconSize}
        fill
      />

      {/* 2. Search Button */}
      <IndividualNavButton
        active={isActive("/hotels/destination") || isActive("/hotels/find")}
        label="Search"
        icon={Search}
        onClick={() => RouterPush(router, "/hotels/destination")}
        size={iconSize}
      />

      {/* 3. Offers Button */}
      <IndividualNavButton
        active={isActive("/offers")}
        label="Offers"
        icon={Percent}
        onClick={() => {
          toast("Offers not available yet");
        }}
        size={iconSize}
      />

      {/* 4. Bookings Button */}
      <IndividualNavButton
        active={isBookingTab}
        label="Bookings"
        icon={History}
        onClick={() => {
          if (!isLoggedIn) {
            RouterPush(router, "/login");
          } else {
            setTab("all");
            RouterPush(router, "/profile?tab=all");
          }
        }}
        size={iconSize}
      />

      {/* 5. Profile/You Button */}
      <div className="flex-1 flex justify-center">
        {!isLoggedIn ? (
          !isMobile ? (
            <div className="flex flex-col items-center text-muted-foreground opacity-50">
              <User size={iconSize} />
              <span className="text-[10px] font-medium mt-1">You</span>
            </div>
          ) : (
            <IndividualNavButton
              active={isActive("/login")}
              onClick={() => RouterPush(router, "/login")}
              icon={User}
              label="You"
              size={iconSize}
            />
          )
        ) : (
          <IndividualNavButton
            active={isActive("/profile") && !isBookingTab}
            onClick={() => RouterPush(router, "/profile")}
            icon={User}
            label="You"
            size={iconSize}
            fill
          />
        )}
      </div>
    </nav>
  );
}

// Fixed Individual Button Component
function IndividualNavButton({ active, onClick, icon: Icon, label, size, fill }: any) {
  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center justify-center flex-1 h-full pt-0.5 cursor-pointer select-none focus:outline-none"
    >
      {active && (
        <motion.span
          layoutId="mobileBottomNavTopBar"
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          className="absolute top-0 h-[2.5px] w-7 rounded-full bg-[#0c3926] dark:bg-emerald-400"
        />
      )}
      <motion.div
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className={cn(
          "flex flex-col items-center gap-0.5 px-3 py-1 rounded-2xl transition-colors duration-200",
          active
            ? "text-[#0c3926] dark:text-emerald-400 font-semibold"
            : "text-muted-foreground hover:text-foreground font-medium"
        )}
      >
        <div className="relative flex items-center justify-center w-8 h-6">
          {active && (
            <motion.span
              layoutId="mobileBottomNavPill"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 rounded-full bg-emerald-700/10 dark:bg-emerald-400/15"
            />
          )}
          <Icon
            size={size}
            strokeWidth={active ? 2.3 : 1.9}
            fill={active && fill ? "currentColor" : "none"}
            className="relative z-10"
          />
        </div>
        <span className="text-[10px] tracking-[0.01em] leading-none">{label}</span>
      </motion.div>
    </button>
  );
}