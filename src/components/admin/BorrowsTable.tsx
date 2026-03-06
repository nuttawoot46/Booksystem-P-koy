"use client";

import { useEffect, useState, useCallback } from "react";
import { BorrowRequest } from "@/lib/types/database";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Toast } from "@/components/ui/Toast";

export function BorrowsTable() {
  const [borrows, setBorrows] = useState<BorrowRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [month, setMonth] = useState("");
  const [department, setDepartment] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const fetchBorrows = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (month) params.set("month", month);
      if (department) params.set("department", department);
      const res = await fetch(`/api/admin/borrows?${params.toString()}`);
      const data = await res.json();
      setBorrows(data.borrows || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [month, department]);

  useEffect(() => {
    fetchBorrows();
  }, [fetchBorrows]);

  async function updateStatus(id: string, newStatus: string) {
    try {
      const res = await fetch(`/api/admin/borrows/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setToast({ message: "อัปเดตสถานะสำเร็จ", type: "success" });
        fetchBorrows();
      } else {
        const data = await res.json();
        setToast({ message: data.error || "เกิดข้อผิดพลาด", type: "error" });
      }
    } catch {
      setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
    }
  }

  function exportCSV() {
    const headers = ["ผู้ยืม", "แผนก", "ชื่อหนังสือ", "วันที่เบิก", "สถานะ"];
    const statusMap: Record<string, string> = {
      pending: "รอดำเนินการ",
      approved: "อนุมัติแล้ว",
      rejected: "ปฏิเสธ",
      delivered: "จัดส่งสำเร็จ",
    };
    const rows = borrows.map((r) => [
      r.borrower_name,
      r.department,
      r.book_title || "",
      r.borrow_date,
      statusMap[r.status] || r.status,
    ]);
    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `borrow-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("th-TH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const monthOptions: string[] = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthOptions.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }

  function formatMonthLabel(m: string) {
    const [y, mo] = m.split("-");
    const d = new Date(parseInt(y), parseInt(mo) - 1, 1);
    return d.toLocaleDateString("th-TH", { month: "long", year: "numeric" });
  }

  const selectClass = "w-full rounded-[10px] border border-grey-200 bg-grey-50 px-3 py-2 text-sm focus:ring-1 focus:ring-primary/20 focus:border-primary outline-none";

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-black-500">รายงานการเบิกหนังสือ</h2>
          <p className="text-grey-500 text-sm">ประวัติข้อมูลการเบิกและรับหนังสือของสมาชิก</p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-grey-100 text-grey-700 rounded-[10px] font-semibold hover:bg-grey-200 transition-all border border-grey-200"
        >
          <span className="material-symbols-outlined text-xl">download</span>
          <span>ส่งออก CSV</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-[12px] border border-grey-200 mb-6 flex flex-wrap gap-4 items-end shadow-sm">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label className="text-xs font-bold text-grey-500 uppercase">กรองตามเดือน</label>
          <select className={selectClass} value={month} onChange={(e) => setMonth(e.target.value)}>
            <option value="">ทุกเดือน</option>
            {monthOptions.map((m) => (
              <option key={m} value={m}>{formatMonthLabel(m)}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label className="text-xs font-bold text-grey-500 uppercase">กรองตามแผนก</label>
          <select className={selectClass} value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">ทุกแผนก</option>
            <option value="Management">Management</option>
            <option value="Marketing(COP)">Marketing(COP)</option>
            <option value="Marketing(DIS)">Marketing(DIS)</option>
            <option value="Accounting & Finance">Accounting & Finance</option>
            <option value="Inspiration">Inspiration</option>
            <option value="Procurement">Procurement</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-grey-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-grey-50 text-grey-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">ผู้ยืม</th>
                <th className="px-6 py-4">แผนก</th>
                <th className="px-6 py-4">ชื่อหนังสือ</th>
                <th className="px-6 py-4">วันที่เบิก</th>
                <th className="px-6 py-4">สถานะ</th>
                <th className="px-6 py-4 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-100 text-sm">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-32" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-16" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-40" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-16 ml-auto" /></td>
                  </tr>
                ))
              ) : borrows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-grey-400">
                    ไม่พบรายการเบิก
                  </td>
                </tr>
              ) : (
                borrows.map((borrow) => (
                  <tr key={borrow.id}>
                    <td className="px-6 py-4 font-medium">{borrow.borrower_name}</td>
                    <td className="px-6 py-4 text-grey-600">{borrow.department}</td>
                    <td className="px-6 py-4 text-black-500">{borrow.book_title || "-"}</td>
                    <td className="px-6 py-4 text-grey-600">{formatDate(borrow.borrow_date)}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={borrow.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      {borrow.status === "pending" && (
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => updateStatus(borrow.id, "delivered")}
                            className="px-2 py-1 text-xs font-bold rounded-[6px] bg-green-50 text-green-500 hover:bg-green-50/80 transition-colors"
                          >
                            จัดส่ง
                          </button>
                          <button
                            onClick={() => updateStatus(borrow.id, "rejected")}
                            className="px-2 py-1 text-xs font-bold rounded-[6px] bg-red-50 text-red-500 hover:bg-red-50/80 transition-colors"
                          >
                            ปฏิเสธ
                          </button>
                        </div>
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
