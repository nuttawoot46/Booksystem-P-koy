"use client";

import { useEffect, useState } from "react";
import { Review } from "@/lib/types/database";
import { StarRating } from "@/components/ui/StarRating";

export function ReviewsSidebar() {
  const [reviews, setReviews] = useState<(Review & { book_title?: string })[]>([]);

  useEffect(() => {
    fetch("/api/reviews?limit=5")
      .then((res) => res.json())
      .then((data) => setReviews(data.reviews || []))
      .catch(() => {});
  }, []);

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  return (
    <div className="bg-primary-50 rounded-[12px] p-6 border border-primary-100">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-black-500">
        <span className="material-symbols-outlined text-primary FILL-1">forum</span>
        รีวิวล่าสุด
      </h3>
      <div className="space-y-6">
        {reviews.length === 0 && (
          <p className="text-sm text-grey-400">ยังไม่มีรีวิว</p>
        )}
        {reviews.map((review, idx) => (
          <div
            key={review.id}
            className={`flex flex-col gap-2 ${idx > 0 ? "pt-4 border-t border-primary-100" : ""}`}
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary-200 flex items-center justify-center font-bold text-xs text-primary">
                {getInitials(review.reviewer_name)}
              </div>
              <div>
                <p className="text-xs font-bold text-black-500">{review.reviewer_name}</p>
                {review.book_title && (
                  <p className="text-[10px] text-grey-400">{review.book_title}</p>
                )}
              </div>
            </div>
            {review.comment && (
              <p className="text-sm italic text-grey-600">&ldquo;{review.comment}&rdquo;</p>
            )}
            <StarRating rating={review.rating} size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
