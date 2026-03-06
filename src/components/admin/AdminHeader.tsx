"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function AdminHeader() {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  return (
    <header className="h-16 bg-white border-b border-grey-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-grey-400 group-focus-within:text-primary transition-colors">
            search
          </span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-grey-50 border-none rounded-[10px] focus:ring-2 focus:ring-primary/20 focus:bg-white text-sm transition-all"
            placeholder="ค้นหาหนังสือ, รหัสการเบิก, ชื่อผู้ใช้..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-grey-500 hover:bg-grey-50 rounded-[10px] relative">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button
          onClick={handleSignOut}
          className="p-2 text-grey-500 hover:bg-grey-50 rounded-[10px]"
          title="ออกจากระบบ"
        >
          <span className="material-symbols-outlined">logout</span>
        </button>
      </div>
    </header>
  );
}
