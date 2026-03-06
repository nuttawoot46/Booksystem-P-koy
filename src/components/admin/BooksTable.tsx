"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Book } from "@/lib/types/database";
import { StockBadgeThai } from "@/components/ui/StockBadge";
import { Pagination } from "@/components/ui/Pagination";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { AddBookModal } from "./AddBookModal";
import { Toast } from "@/components/ui/Toast";

export function BooksTable() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editBook, setEditBook] = useState<Book | null>(null);
  const [deleteBook, setDeleteBook] = useState<Book | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const itemsPerPage = 10;

  const fetchBooks = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/books?page=${page}&limit=${itemsPerPage}`);
      const data = await res.json();
      setBooks(data.books || []);
      setTotalItems(data.total || 0);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  async function handleDelete() {
    if (!deleteBook) return;
    try {
      const res = await fetch(`/api/admin/books/${deleteBook.id}`, { method: "DELETE" });
      if (res.ok) {
        setToast({ message: "ลบหนังสือสำเร็จ", type: "success" });
        fetchBooks();
      } else {
        setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
      }
    } catch {
      setToast({ message: "เกิดข้อผิดพลาด", type: "error" });
    }
    setDeleteBook(null);
  }

  function formatDate(dateStr: string | null) {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("th-TH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="mb-12" id="manage-books">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-black-500">จัดการหนังสือ</h2>
          <p className="text-grey-500 text-sm">เพิ่ม ลบ หรือแก้ไขข้อมูลหนังสือในระบบ</p>
        </div>
        <button
          onClick={() => {
            setEditBook(null);
            setShowAddModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-[10px] font-semibold hover:bg-primary-600 transition-all shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined text-xl font-bold">add</span>
          <span>เพิ่มหนังสือใหม่</span>
        </button>
      </div>
      <div className="bg-white rounded-[12px] border border-grey-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-grey-50 text-grey-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">หน้าปก</th>
                <th className="px-6 py-4">ชื่อหนังสือ</th>
                <th className="px-6 py-4">คงเหลือ</th>
                <th className="px-6 py-4">วันที่ซื้อ</th>
                <th className="px-6 py-4">ราคา (บาท)</th>
                <th className="px-6 py-4 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-100">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="w-10 h-14 bg-grey-200 rounded-[6px]" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-40" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-16" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-16" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-grey-200 rounded w-16 ml-auto" /></td>
                  </tr>
                ))
              ) : books.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-grey-400">
                    ยังไม่มีหนังสือในระบบ
                  </td>
                </tr>
              ) : (
                books.map((book) => (
                  <tr key={book.id} className="hover:bg-grey-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-10 h-14 bg-grey-50 rounded-[6px] overflow-hidden flex items-center justify-center border border-grey-200">
                        {book.cover_image ? (
                          <Image
                            src={book.cover_image}
                            alt={book.title}
                            width={40}
                            height={56}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <span className="material-symbols-outlined text-grey-300 text-sm">menu_book</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-black-500">{book.title}</p>
                      <p className="text-xs text-grey-500">
                        {book.author && `${book.author} · `}
                        หมวดหมู่: {book.category || "ทั่วไป"}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <StockBadgeThai stock={book.stock} />
                    </td>
                    <td className="px-6 py-4 text-sm text-grey-600">{formatDate(book.purchase_date)}</td>
                    <td className="px-6 py-4 text-sm text-black-500 font-medium">
                      {book.price.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditBook(book);
                            setShowAddModal(true);
                          }}
                          className="p-2 text-grey-400 hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button
                          onClick={() => setDeleteBook(book)}
                          className="p-2 text-grey-400 hover:text-red-500 transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {totalItems > 0 && (
          <Pagination
            currentPage={page}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={setPage}
          />
        )}
      </div>

      <AddBookModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditBook(null);
        }}
        onSaved={fetchBooks}
        editBook={editBook}
      />

      <ConfirmDialog
        isOpen={!!deleteBook}
        title="ยืนยันการลบ"
        message={`คุณต้องการลบหนังสือ "${deleteBook?.title}" ใช่หรือไม่?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteBook(null)}
      />

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
