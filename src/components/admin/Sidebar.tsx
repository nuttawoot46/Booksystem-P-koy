"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface SidebarProps {
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
}

const mainMenuItems = [
  { href: "/admin", icon: "menu_book", label: "จัดการหนังสือ" },
  { href: "/admin/borrows", icon: "analytics", label: "รายงานการเบิก" },
  { href: "/admin/suggestions", icon: "lightbulb", label: "จัดการหนังสือแนะนำ" },
  { href: "/admin/reviews", icon: "rate_review", label: "จัดการรีวิว" },
];

export function Sidebar({ userName, userEmail }: SidebarProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  }

  return (
    <aside className="w-64 bg-white border-r border-grey-200 flex flex-col sticky top-0 h-screen shrink-0">
      <div className="p-6 flex items-center gap-3">
        <Image
          src="https://i.ibb.co/4wdW4yvd/ICP-ladda-logo-01-Copy.png"
          alt="ICP Ladda"
          width={110}
          height={36}
          className="h-8 w-auto"
        />
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        <div className="text-xs font-semibold text-grey-400 uppercase tracking-wider px-2 mb-2">
          เมนูหลัก
        </div>
        {mainMenuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-colors group ${
              isActive(item.href)
                ? "active-link"
                : "text-grey-600 hover:bg-grey-50"
            }`}
          >
            <span className="material-symbols-outlined text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-grey-200">
        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary font-bold text-sm">
            {userName?.charAt(0)?.toUpperCase() || "A"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-black-500">
              {userName || "Admin"}
            </p>
            <p className="text-xs text-grey-500 truncate">
              {userEmail || "ผู้ดูแลระบบ"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
