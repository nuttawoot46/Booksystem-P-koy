import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month"); // e.g., "2024-01"
  const department = searchParams.get("department");

  const supabase = createAdminClient();

  let query = supabase
    .from("borrow_requests")
    .select("*, books(title)")
    .order("created_at", { ascending: false });

  if (month) {
    const [year, mo] = month.split("-").map(Number);
    const startDate = new Date(year, mo - 1, 1).toISOString();
    const endDate = new Date(year, mo, 1).toISOString();
    query = query.gte("created_at", startDate).lt("created_at", endDate);
  }

  if (department) {
    query = query.eq("department", department);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const borrows = (data || []).map((r: Record<string, unknown>) => ({
    ...r,
    book_title: (r.books as { title: string } | null)?.title || "",
    books: undefined,
  }));

  return NextResponse.json({ borrows });
}
