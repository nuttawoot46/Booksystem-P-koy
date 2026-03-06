import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("*, books(title)")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const reviews = (data || []).map((r: Record<string, unknown>) => ({
    ...r,
    book_title: (r.books as { title: string } | null)?.title || "",
    books: undefined,
  }));

  return NextResponse.json({ reviews });
}
