"use client";

import Image from "next/image";
import { Book } from "@/lib/types/database";
import { StockBadge } from "@/components/ui/StockBadge";

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onReview: (book: Book) => void;
}

export function BookCard({ book, onSelect, onReview }: BookCardProps) {
  return (
    <div className="bg-white border border-grey-200 rounded-[12px] overflow-hidden hover:shadow-xl transition-all flex flex-col">
      <div className="relative h-64 overflow-hidden bg-grey-50">
        {book.cover_image ? (
          <Image
            className="w-full h-full object-cover"
            src={book.cover_image}
            alt={book.title}
            width={400}
            height={256}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-grey-300">
            <span className="material-symbols-outlined text-6xl">menu_book</span>
          </div>
        )}
        {(book.avg_rating ?? 0) > 0 && (
          <div className="absolute bottom-4 left-4 bg-black-500/70 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
            <span className="material-symbols-outlined text-yellow-500 text-xs FILL-1">star</span>
            {(book.avg_rating ?? 0).toFixed(1)} ({book.review_count ?? 0})
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg leading-tight text-black-500">{book.title}</h3>
          <StockBadge stock={book.stock} />
        </div>
        {book.author && (
          <p className="text-grey-400 text-xs mb-1">โดย {book.author}</p>
        )}
        <p className="text-grey-500 text-sm line-clamp-3 mb-6">
          {book.description || `หมวดหมู่: ${book.category || "ทั่วไป"}`}
        </p>
        <div className="mt-auto flex gap-3">
          {book.stock > 0 ? (
            <button
              onClick={() => onSelect(book)}
              className="flex-1 bg-primary text-white text-sm font-bold py-2.5 rounded-[10px] text-center hover:bg-primary-600 transition-colors"
            >
              เลือกหนังสือ
            </button>
          ) : (
            <button
              className="flex-1 bg-grey-200 text-grey-400 text-sm font-bold py-2.5 rounded-[10px] cursor-not-allowed"
              disabled
            >
              สินค้าหมด
            </button>
          )}
          <button
            onClick={() => onReview(book)}
            className="px-3 py-2.5 border border-grey-200 rounded-[10px] hover:bg-grey-50 transition-colors"
          >
            <span className="material-symbols-outlined text-xl FILL-1">reviews</span>
          </button>
        </div>
      </div>
    </div>
  );
}
