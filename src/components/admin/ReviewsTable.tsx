"use client";

import { useEffect, useState, useCallback } from "react";
import { Review } from "@/lib/types/database";
import { StarRating } from "@/components/ui/StarRating";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Toast } from "@/components/ui/Toast";

export function ReviewsTable() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteReview, setDeleteReview] = useState<Review | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/reviews");
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  async function handleDelete() {
    if (!deleteReview) return;
    try {
      const res = await fetch(`/api/admin/reviews/${deleteReview.id}`, { method: "DELETE" });
      if (res.ok) {
        setToast({ message: "ลบรีวิวสำเร็จ", type: "success" });
        fetchReviews();
      } else {
        setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
      }
    } catch {
      setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
    }
    setDeleteReview(null);
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("th-TH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-black-500">จัดการรีวิว</h2>
          <p className="text-grey-500 text-sm">จัดการความคิดเห็นและคะแนนรีวิวหนังสือจากสมาชิก</p>
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-grey-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-grey-50 text-grey-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">หนังสือ</th>
                <th className="px-6 py-4">ผู้รีวิว</th>
                <th className="px-6 py-4">คะแนน</th>
                <th className="px-6 py-4">ความคิดเห็น</th>
                <th className="px-6 py-4">วันที่</th>
                <th className="px-6 py-4 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-100 text-sm">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-32" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-28" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-20" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-48" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-8 ml-auto" /></td>
                  </tr>
                ))
              ) : reviews.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-grey-400">
                    ยังไม่มีรีวิว
                  </td>
                </tr>
              ) : (
                reviews.map((review) => (
                  <tr key={review.id} className="hover:bg-grey-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-black-500">
                      {review.book_title || "-"}
                    </td>
                    <td className="px-6 py-4">{review.reviewer_name}</td>
                    <td className="px-6 py-4">
                      <StarRating rating={review.rating} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-grey-600 max-w-sm truncate">
                      {review.comment || "-"}
                    </td>
                    <td className="px-6 py-4 text-grey-500">{formatDate(review.created_at)}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setDeleteReview(review)}
                        className="p-2 text-grey-400 hover:text-red-500 transition-colors"
                        title="ลบรีวิว"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!deleteReview}
        title="ยืนยันการลบรีวิว"
        message={`คุณต้องการลบรีวิวของ "${deleteReview?.reviewer_name}" ใช่หรือไม่?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteReview(null)}
      />

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
}
