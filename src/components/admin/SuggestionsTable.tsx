"use client";

import { useEffect, useState, useCallback } from "react";
import { BookSuggestion } from "@/lib/types/database";
import { Toast } from "@/components/ui/Toast";

export function SuggestionsTable() {
  const [suggestions, setSuggestions] = useState<BookSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const fetchSuggestions = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/suggestions");
      const data = await res.json();
      setSuggestions(data.suggestions || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSuggestions();
  }, [fetchSuggestions]);

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/admin/suggestions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setToast({ message: status === "approved" ? "อนุมัติสำเร็จ" : "ปฏิเสธสำเร็จ", type: "success" });
        fetchSuggestions();
      } else {
        setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
      }
    } catch {
      setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
    }
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("th-TH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const statusLabel: Record<string, { text: string; bg: string }> = {
    pending: { text: "รอพิจารณา", bg: "bg-yellow-50 text-yellow-500" },
    approved: { text: "อนุมัติแล้ว", bg: "bg-green-50 text-green-500" },
    rejected: { text: "ปฏิเสธ", bg: "bg-red-50 text-red-500" },
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-black-500">จัดการหนังสือแนะนำ</h2>
          <p className="text-grey-500 text-sm">ตรวจสอบและพิจารณารายการหนังสือที่สมาชิกเสนอแนะ</p>
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-grey-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-grey-50 text-grey-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">ชื่อหนังสือ / ผู้เขียน</th>
                <th className="px-6 py-4">เหตุผลที่แนะนำ</th>
                <th className="px-6 py-4">ผู้เสนอ / แผนก</th>
                <th className="px-6 py-4">วันที่เสนอ</th>
                <th className="px-6 py-4 text-right">สถานะ / จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-100 text-sm">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-40" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-48" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-32" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-24 ml-auto" /></td>
                  </tr>
                ))
              ) : suggestions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-grey-400">
                    ยังไม่มีรายการแนะนำ
                  </td>
                </tr>
              ) : (
                suggestions.map((s) => (
                  <tr key={s.id} className="hover:bg-grey-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-black-500">{s.book_title}</p>
                      <p className="text-xs text-grey-500">{s.author || "-"}</p>
                    </td>
                    <td className="px-6 py-4 text-grey-600 max-w-xs truncate">
                      {s.reason || "-"}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium">{s.suggester_name}</p>
                      <p className="text-xs text-grey-500">{s.suggester_department || "-"}</p>
                    </td>
                    <td className="px-6 py-4 text-grey-600">{formatDate(s.created_at)}</td>
                    <td className="px-6 py-4 text-right">
                      {s.status === "pending" ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => updateStatus(s.id, "approved")}
                            className="px-3 py-1 text-xs font-bold rounded-[6px] bg-green-50 text-green-500 hover:bg-green-50/80 transition-colors"
                          >
                            อนุมัติ
                          </button>
                          <button
                            onClick={() => updateStatus(s.id, "rejected")}
                            className="px-3 py-1 text-xs font-bold rounded-[6px] bg-red-50 text-red-500 hover:bg-red-50/80 transition-colors"
                          >
                            ปฏิเสธ
                          </button>
                        </div>
                      ) : (
                        <span className={`px-3 py-1 text-xs font-bold rounded-[6px] ${statusLabel[s.status]?.bg}`}>
                          {statusLabel[s.status]?.text}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
}
