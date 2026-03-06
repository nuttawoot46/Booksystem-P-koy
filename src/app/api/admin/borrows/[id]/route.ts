import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!["pending", "approved", "rejected", "delivered"].includes(status)) {
      return NextResponse.json({ error: "สถานะไม่ถูกต้อง" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Get the borrow request to find the book_id
    const { data: borrow, error: borrowError } = await supabase
      .from("borrow_requests")
      .select("book_id, status")
      .eq("id", id)
      .single();

    if (borrowError || !borrow) {
      return NextResponse.json({ error: "ไม่พบรายการเบิก" }, { status: 404 });
    }

    // Update status
    const { error } = await supabase
      .from("borrow_requests")
      .update({ status })
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // If rejected, restore stock (since it was decremented on borrow)
    if (status === "rejected" && borrow.status !== "rejected") {
      await supabase.rpc("increment_book_stock", { book_uuid: borrow.book_id });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
