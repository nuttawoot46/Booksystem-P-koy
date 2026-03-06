import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();

  // Total books
  const { count: totalBooks } = await supabase
    .from("books")
    .select("*", { count: "exact", head: true });

  // Borrows this month
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const { count: borrowsThisMonth } = await supabase
    .from("borrow_requests")
    .select("*", { count: "exact", head: true })
    .gte("created_at", firstDayOfMonth);

  // Most popular book
  const { data: popularData } = await supabase
    .from("borrow_requests")
    .select("book_id, books(title)")
    .order("book_id");

  let popularBook: { title: string; count: number } | null = null;
  if (popularData && popularData.length > 0) {
    const counts: Record<string, { title: string; count: number }> = {};
    for (const row of popularData) {
      const bookId = row.book_id;
      const title = (row.books as unknown as { title: string })?.title || "Unknown";
      if (!counts[bookId]) counts[bookId] = { title, count: 0 };
      counts[bookId].count++;
    }
    const sorted = Object.values(counts).sort((a, b) => b.count - a.count);
    popularBook = sorted[0] || null;
  }

  // Pending items
  const { count: pendingBorrows } = await supabase
    .from("borrow_requests")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");

  const { count: pendingSuggestions } = await supabase
    .from("book_suggestions")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");

  return NextResponse.json({
    total_books: totalBooks || 0,
    borrows_this_month: borrowsThisMonth || 0,
    popular_book: popularBook,
    pending_items: (pendingBorrows || 0) + (pendingSuggestions || 0),
  });
}
