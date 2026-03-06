import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { book_title, author, reason, suggester_name, suggester_department } = body;

    if (!book_title || !suggester_name) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบ" }, { status: 400 });
    }

    const supabase = createAdminClient();

    const { error } = await supabase.from("book_suggestions").insert({
      book_title,
      author,
      reason,
      suggester_name,
      suggester_department,
      status: "pending",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "ส่งข้อเสนอแนะสำเร็จ" });
  } catch {
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
