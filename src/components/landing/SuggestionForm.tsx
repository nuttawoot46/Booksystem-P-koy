"use client";

import { useState } from "react";
import { Toast } from "@/components/ui/Toast";

export function SuggestionForm() {
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [reason, setReason] = useState("");
  const [suggesterName, setSuggesterName] = useState("");
  const [suggesterDepartment, setSuggesterDepartment] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!bookTitle.trim() || !suggesterName.trim()) {
      setToast({ message: "กรุณากรอกข้อมูลให้ครบ", type: "error" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book_title: bookTitle.trim(),
          author: author.trim() || null,
          reason: reason.trim() || null,
          suggester_name: suggesterName.trim(),
          suggester_department: suggesterDepartment.trim() || null,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setToast({ message: "ส่งข้อเสนอแนะสำเร็จ!", type: "success" });
        setBookTitle("");
        setAuthor("");
        setReason("");
        setSuggesterName("");
        setSuggesterDepartment("");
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
      className="bg-grey-50 p-8 rounded-[12px] border-2 border-dashed border-grey-300"
      id="suggest"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-yellow-50 text-yellow-500 rounded-[10px]">
          <span className="material-symbols-outlined FILL-1">lightbulb</span>
        </div>
        <h2 className="text-2xl font-bold text-black-500">แนะนำหนังสือเล่มใหม่</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-grey-700">ชื่อหนังสือที่แนะนำ</label>
          <input
            className="rounded-[10px] border border-grey-300 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
            placeholder="ชื่อหนังสือ"
            type="text"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-grey-700">ผู้เขียน</label>
          <input
            className="rounded-[10px] border border-grey-300 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
            placeholder="ชื่อผู้เขียน"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-grey-700">เหตุผลที่ต้องการแนะนำ</label>
          <textarea
            className="rounded-[10px] border border-grey-300 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
            placeholder="ทำไมเราควรเพิ่มหนังสือเล่มนี้เข้าคลัง?"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-grey-700">ชื่อผู้แนะนำ</label>
            <input
              className="rounded-[10px] border border-grey-300 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
              type="text"
              value={suggesterName}
              onChange={(e) => setSuggesterName(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-grey-700">แผนก</label>
            <select
              className="rounded-[10px] border border-grey-300 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
              value={suggesterDepartment}
              onChange={(e) => setSuggesterDepartment(e.target.value)}
            >
              <option value="">เลือกแผนก</option>
              <option value="Management">Management</option>
              <option value="Marketing(COP)">Marketing(COP)</option>
              <option value="Marketing(DIS)">Marketing(DIS)</option>
              <option value="Accounting & Finance">Accounting & Finance</option>
              <option value="Inspiration">Inspiration</option>
              <option value="Procurement">Procurement</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black-500 text-white font-bold py-3 rounded-[10px] mt-2 transition-all hover:bg-black-600 disabled:opacity-50"
        >
          {loading ? "กำลังส่ง..." : "ส่งข้อเสนอแนะ"}
        </button>
      </form>
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
