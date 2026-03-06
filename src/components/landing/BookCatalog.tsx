"use client";

import { useEffect, useState, useCallback } from "react";
import { Book } from "@/lib/types/database";
import { BookCard } from "./BookCard";
import { ReviewsSidebar } from "./ReviewsSidebar";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";

interface BookCatalogProps {
  searchQuery: string;
  onSelectBook: (book: Book) => void;
}

export function BookCatalog({ searchQuery, onSelectBook }: BookCatalogProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewModal, setReviewModal] = useState<Book | null>(null);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const fetchBooks = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set("search", searchQuery);
      const res = await fetch(`/api/books?${params.toString()}`);
      const data = await res.json();
      setBooks(data.books || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const timer = setTimeout(fetchBooks, 300);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewModal || !reviewerName.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book_id: reviewModal.id,
          reviewer_name: reviewerName.trim(),
          rating: reviewRating,
          comment: reviewComment.trim() || null,
        }),
      });
      if (res.ok) {
        setToast({ message: "ส่งรีวิวสำเร็จ!", type: "success" });
        setReviewModal(null);
        setReviewerName("");
        setReviewRating(5);
        setReviewComment("");
        fetchBooks();
      } else {
        const data = await res.json();
        setToast({ message: data.error || "เกิดข้อผิดพลาด", type: "error" });
      }
    } catch {
      setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  function handleSelectBook(book: Book) {
    onSelectBook(book);
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 py-12 border-t border-grey-200" id="catalog">
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border border-grey-200 rounded-[12px] overflow-hidden animate-pulse">
                <div className="h-64 bg-grey-100" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-grey-200 rounded w-3/4" />
                  <div className="h-4 bg-grey-100 rounded w-full" />
                  <div className="h-10 bg-grey-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 py-12 border-t border-grey-200" id="catalog">
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 text-black-500">แคตตาล็อกหนังสือ</h2>
              <p className="text-grey-500">
                สำรวจหนังสือเล่มที่น่าสนใจสำหรับโปรเจกต์ถัดไปของคุณ
              </p>
            </div>
          </div>
          {books.length === 0 ? (
            <div className="text-center py-20 text-grey-400">
              <span className="material-symbols-outlined text-5xl mb-4 block">search_off</span>
              <p className="text-lg">ไม่พบหนังสือ</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onSelect={handleSelectBook}
                  onReview={setReviewModal}
                />
              ))}
            </div>
          )}
        </div>
        <aside className="flex flex-col gap-8">
          <ReviewsSidebar />
        </aside>
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={!!reviewModal}
        onClose={() => setReviewModal(null)}
        title={`รีวิว: ${reviewModal?.title || ""}`}
      >
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-black-500">ชื่อผู้รีวิว</label>
            <input
              className="rounded-[10px] border border-grey-200 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
              type="text"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-black-500">คะแนน</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  className="text-yellow-500"
                >
                  <span className={`material-symbols-outlined text-2xl ${star <= reviewRating ? "FILL-1" : ""}`}>
                    star
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-black-500">ความคิดเห็น</label>
            <textarea
              className="rounded-[10px] border border-grey-200 px-3 py-2 focus:border-primary focus:ring-primary focus:ring-1 outline-none"
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-white font-bold py-2.5 rounded-[10px] hover:bg-primary-600 disabled:opacity-50"
          >
            {submitting ? "กำลังส่ง..." : "ส่งรีวิว"}
          </button>
        </form>
      </Modal>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
}
