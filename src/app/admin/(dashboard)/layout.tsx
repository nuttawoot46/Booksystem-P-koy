import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/admin/Sidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        userName={user.user_metadata?.full_name || user.email?.split("@")[0]}
        userEmail={user.email}
      />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminHeader />
        <div className="p-8 overflow-y-auto flex-1">{children}</div>
      </main>
    </div>
  );
}
