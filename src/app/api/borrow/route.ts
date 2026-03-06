import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { borrower_name, department, book_id, borrow_date } = body;

    if (!borrower_name || !department || !book_id || !borrow_date) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบ" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Check if book exists and has stock
    const { data: book, error: bookError } = await supabase
      .from("books")
      .select("id, stock, title")
      .eq("id", book_id)
      .single();

    if (bookError || !book) {
      return NextResponse.json({ error: "ไม่พบหนังสือ" }, { status: 404 });
    }

    if (book.stock <= 0) {
      return NextResponse.json({ error: "หนังสือหมดสต็อก" }, { status: 400 });
    }

    // Check 1 book per person per month (exclude rejected)
    const borrowMonth = borrow_date.substring(0, 7); // "YYYY-MM"
    const monthStart = `${borrowMonth}-01`;
    const [y, m] = borrowMonth.split("-").map(Number);
    const nextMonth = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, "0")}-01`;

    const { count } = await supabase
      .from("borrow_requests")
      .select("id", { count: "exact", head: true })
      .eq("borrower_name", borrower_name)
      .neq("status", "rejected")
      .gte("borrow_date", monthStart)
      .lt("borrow_date", nextMonth);

    if (count && count >= 1) {
      return NextResponse.json(
        { error: "คุณเบิกหนังสือได้ 1 เล่มต่อเดือนเท่านั้น" },
        { status: 400 }
      );
    }

    // Create borrow request
    const { error } = await supabase.from("borrow_requests").insert({
      borrower_name,
      department,
      book_id,
      borrow_date,
      status: "pending",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Decrement stock immediately
    await supabase.rpc("decrement_book_stock", { book_uuid: book_id });

    return NextResponse.json({ success: true, message: "ลงทะเบียนเบิกสำเร็จ" });
  } catch {
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
