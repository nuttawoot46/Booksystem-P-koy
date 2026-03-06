"use client";

import { useState, useEffect } from "react";
import { Book } from "@/lib/types/database";
import { Modal } from "@/components/ui/Modal";

interface AddBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  editBook?: Book | null;
}

export function AddBookModal({ isOpen, onClose, onSaved, editBook }: AddBookModalProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [stock, setStock] = useState(0);
  const [price, setPrice] = useState(0);
  const [purchaseDate, setPurchaseDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editBook) {
      setTitle(editBook.title);
      setAuthor(editBook.author || "");
      setCategory(editBook.category || "");
      setDescription(editBook.description || "");
      setCoverImage(editBook.cover_image || "");
      setStock(editBook.stock);
      setPrice(editBook.price);
      setPurchaseDate(editBook.purchase_date || "");
    } else {
      setTitle("");
      setAuthor("");
      setCategory("");
      setDescription("");
      setCoverImage("");
      setStock(0);
      setPrice(0);
      setPurchaseDate(new Date().toISOString().split("T")[0]);
    }
    setError("");
  }, [editBook, isOpen]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("กรุณากรอกชื่อหนังสือ");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = editBook ? `/api/admin/books/${editBook.id}` : "/api/admin/books";
      const method = editBook ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          author: author.trim() || null,
          category: category.trim() || null,
          description: description.trim() || null,
          cover_image: coverImage.trim() || null,
          stock,
          price,
          purchase_date: purchaseDate || null,
        }),
      });

      if (res.ok) {
        onSaved();
        onClose();
      } else {
        const data = await res.json();
        setError(data.error || "เกิดข้อผิดพลาด");
      }
    } catch {
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อ");
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full rounded-[10px] border border-grey-200 bg-grey-50 px-3 py-2 focus:ring-1 focus:ring-primary/20 focus:border-primary outline-none";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editBook ? "แก้ไขหนังสือ" : "เพิ่มหนังสือใหม่"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 border border-red-500/20 rounded-[10px] text-red-500 text-sm">
            {error}
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-semibold mb-1 text-black-500">ชื่อหนังสือ</label>
            <input className={inputClass} type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold mb-1 text-black-500">ผู้เขียน</label>
            <input className={inputClass} type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-black-500">หมวดหมู่</label>
            <input className={inputClass} type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-black-500">วันที่ซื้อ</label>
            <input className={inputClass} type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-black-500">จำนวนสต็อก</label>
            <input className={inputClass} type="number" min={0} value={stock} onChange={(e) => setStock(parseInt(e.target.value) || 0)} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-black-500">ราคา (บาท)</label>
            <input className={inputClass} type="number" min={0} step="0.01" value={price} onChange={(e) => setPrice(parseFloat(e.target.value) || 0)} />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold mb-1 text-black-500">คำอธิบาย</label>
            <textarea className={inputClass} rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold mb-1 text-black-500">รูปหน้าปก (URL)</label>
            <input className={inputClass} type="text" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} />
          </div>
        </div>
        <div className="pt-4 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 bg-grey-100 rounded-[10px] font-bold hover:bg-grey-200 transition-colors"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2.5 bg-primary text-white rounded-[10px] font-bold hover:bg-primary-600 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
          >
            {loading ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
