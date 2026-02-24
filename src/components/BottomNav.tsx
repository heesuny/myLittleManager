"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-t border-border">
      <div className="max-w-[480px] mx-auto flex">
        <Link
          href="/"
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
            pathname === "/"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className="text-xl">📝</span>
          <span className="text-xs font-medium">입력</span>
        </Link>
        <Link
          href="/dashboard"
          className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
            pathname === "/dashboard"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className="text-xl">📅</span>
          <span className="text-xs font-medium">대시보드</span>
        </Link>
      </div>
    </nav>
  );
}
