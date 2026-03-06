import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "5");

  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("*, books(title)")
    .order("created_at", { ascending: false })
    .limit(limit);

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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { book_id, reviewer_name, rating, comment } = body;

    if (!book_id || !reviewer_name || !rating) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบ" }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: "คะแนนต้องอยู่ระหว่าง 1-5" }, { status: 400 });
    }

    const supabase = createAdminClient();

    const { error } = await supabase.from("reviews").insert({
      book_id,
      reviewer_name,
      rating,
      comment,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "ส่งรีวิวสำเร็จ" });
  } catch {
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
