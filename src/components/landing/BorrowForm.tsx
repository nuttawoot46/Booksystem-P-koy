"use client";

import { useState } from "react";
import { Book } from "@/lib/types/database";
import { Toast } from "@/components/ui/Toast";

interface BorrowFormProps {
  selectedBook: Book | null;
}

const departments = ["Management", "Marketing(COP)", "Marketing(DIS)", "Accounting & Finance", "Inspiration", "Procurement"];

export function BorrowForm({ selectedBook }: BorrowFormProps) {
  const [borrowerName, setBorrowerName] = useState("");
  const [department, setDepartment] = useState("");
  const [borrowDate, setBorrowDate] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBook) {
      setToast({ message: "กรุณาเลือกหนังสือก่อน", type: "error" });
      return;
    }
    if (!borrowerName.trim()) {
      setToast({ message: "กรุณากรอกชื่อ-นามสกุล", type: "error" });
      return;
    }
    if (!department) {
      setToast({ message: "กรุณาเลือกแผนก", type: "error" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/borrow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          borrower_name: borrowerName.trim(),
          department,
          book_id: selectedBook.id,
          borrow_date: borrowDate,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setShowSuccess(true);
        setBorrowerName("");
        setDepartment("");
      } else {
        setToast({ message: data.error || "เกิดข้อผิดพลาด", type: "error" });
      }
    } catch {
      setToast({ message: "เกิดข้อผิดพลาดในการเชื่อมต่อ", type: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="bg-white p-8 rounded-[12px] shadow-sm border border-grey-200"
      id="registration"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary-50 text-primary rounded-[10px]">
          <span className="material-symbols-outlined FILL-1">assignment</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-black-500">ลงทะเบียนเบิกหนังสือ</h2>
          <p className="text-sm text-red-500 font-medium mt-1">
            * 1 เล่ม ต่อคน ต่อเดือน
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-grey-700">ชื่อ-นามสกุล</label>
            <input
              className="rounded-[10px] border border-grey-200 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
              placeholder="สมชาย มุ่งมั่น"
              type="text"
              value={borrowerName}
              onChange={(e) => setBorrowerName(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-grey-700">แผนก</label>
            <select
              className="rounded-[10px] border border-grey-200 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            >
              <option value="" disabled>กรุณาเลือกแผนก</option>
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-grey-700">หนังสือที่เลือก</label>
          <input
            className="bg-grey-50 rounded-[10px] border border-grey-200 px-3 py-2 text-grey-500"
            readOnly
            type="text"
            value={selectedBook?.title || "กรุณาเลือกหนังสือจากแคตตาล็อกด้านบน"}
            placeholder="กรุณาเลือกหนังสือจากแคตตาล็อกด้านบน"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-grey-700">วันที่รับหนังสือ <span className="text-grey-400 font-normal">(วัน/เดือน/ปี)</span></label>
          <input
            className="rounded-[10px] border border-grey-200 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
            type="date"
            value={borrowDate}
            onChange={(e) => setBorrowDate(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading || !selectedBook}
          className="w-full bg-primary hover:bg-primary-600 text-white font-bold py-4 rounded-[10px] mt-4 shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "กำลังดำเนินการ..." : "ยืนยันการเบิกหนังสือ"}
        </button>
      </form>
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-[16px] shadow-2xl p-8 max-w-sm w-full mx-4 text-center animate-in fade-in zoom-in duration-200">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined FILL-1 text-green-500 text-4xl">check_circle</span>
            </div>
            <h3 className="text-xl font-bold text-black-500 mb-2">เบิกหนังสือสำเร็จ!</h3>
            <p className="text-grey-500 text-sm mb-6">
              รายการเบิกหนังสือของคุณถูกส่งเรียบร้อยแล้ว<br />กรุณารอการอนุมัติจากผู้ดูแลระบบ
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full bg-primary hover:bg-primary-600 text-white font-bold py-3 rounded-[10px] transition-colors"
            >
              ตกลง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
