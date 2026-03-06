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
