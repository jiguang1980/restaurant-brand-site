"use client";

import { usePathname } from "next/navigation";
import { AdminNav } from "@/components/admin-nav";

export function AdminFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return children;
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[240px_1fr]">
      <AdminNav />
      <div>{children}</div>
    </div>
  );
}
