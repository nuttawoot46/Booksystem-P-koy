"use client";

import { useEffect, useState } from "react";
import { DashboardStats } from "@/lib/types/database";

export function StatsCards() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then(setStats)
      .catch(() => {});
  }, []);

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-6 rounded-[12px] border border-grey-200 shadow-sm animate-pulse">
            <div className="h-10 w-10 bg-grey-200 rounded-[10px] mb-4" />
            <div className="h-4 bg-grey-200 rounded w-24 mb-2" />
            <div className="h-8 bg-grey-200 rounded w-16" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white p-6 rounded-[12px] border border-grey-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-primary-50 text-primary rounded-[10px]">
            <span className="material-symbols-outlined">library_books</span>
          </div>
        </div>
        <h3 className="text-grey-500 text-sm font-medium">หนังสือทั้งหมด</h3>
        <p className="text-2xl font-bold mt-1 text-black-500">{stats.total_books.toLocaleString()}</p>
      </div>

      <div className="bg-white p-6 rounded-[12px] border border-grey-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-cyan-50 text-cyan-600 rounded-[10px]">
            <span className="material-symbols-outlined">sync_alt</span>
          </div>
        </div>
        <h3 className="text-grey-500 text-sm font-medium">การเบิกเดือนนี้</h3>
        <p className="text-2xl font-bold mt-1 text-black-500">{stats.borrows_this_month.toLocaleString()}</p>
      </div>

      <div className="bg-white p-6 rounded-[12px] border border-grey-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-purple-500/10 text-purple-500 rounded-[10px]">
            <span className="material-symbols-outlined">star</span>
          </div>
          <span className="text-xs font-semibold text-grey-400">เล่มยอดฮิต</span>
        </div>
        <h3 className="text-grey-500 text-sm font-medium">
          {stats.popular_book?.title || "ไม่มีข้อมูล"}
        </h3>
        <p className="text-2xl font-bold mt-1 text-black-500">
          {stats.popular_book ? `${stats.popular_book.count} ครั้ง` : "-"}
        </p>
      </div>

      <div className="bg-white p-6 rounded-[12px] border border-grey-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-red-50 text-red-500 rounded-[10px]">
            <span className="material-symbols-outlined">assignment_late</span>
          </div>
          <span className="text-xs font-semibold text-red-500">รอดำเนินการ</span>
        </div>
        <h3 className="text-grey-500 text-sm font-medium">รายการรอดำเนินการ</h3>
        <p className="text-2xl font-bold mt-1 text-black-500">{stats.pending_items}</p>
      </div>
    </div>
  );
}
