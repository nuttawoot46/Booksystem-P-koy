"use client";

import { useState } from "react";
import Image from "next/image";

interface HeaderProps {
  onSearch: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-grey-200 px-4 md:px-10 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <Image
              src="https://i.ibb.co/4wdW4yvd/ICP-ladda-logo-01-Copy.png"
              alt="ICP Ladda"
              width={120}
              height={40}
              className="h-9 w-auto"
            />
            <div className="h-6 w-px bg-grey-200" />
            <h2 className="text-black-500 text-base font-bold tracking-tight">
              ระบบเบิกหนังสือ
            </h2>
          </div>
          <nav className="hidden lg:flex items-center gap-6">
            <a className="text-grey-600 hover:text-primary text-sm font-medium transition-colors" href="#">
              หน้าแรก
            </a>
            <a className="text-grey-600 hover:text-primary text-sm font-medium transition-colors" href="#catalog">
              แคตตาล็อก
            </a>
            <a className="text-grey-600 hover:text-primary text-sm font-medium transition-colors" href="#registration">
              เบิกหนังสือ
            </a>
            <a className="text-grey-600 hover:text-primary text-sm font-medium transition-colors" href="#suggest">
              แนะนำหนังสือ
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-grey-50 rounded-[10px] px-3 py-1.5 border border-grey-200">
            <span className="material-symbols-outlined text-grey-400 text-xl FILL-1">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm w-40 lg:w-64 outline-none"
              placeholder="ค้นหาชื่อหนังสือ..."
              type="text"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
          <button
            className="lg:hidden p-2 text-grey-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <nav className="lg:hidden mt-3 pb-3 flex flex-col gap-2 border-t border-grey-200 pt-3">
          <a className="text-grey-600 hover:text-primary text-sm font-medium py-2" href="#">หน้าแรก</a>
          <a className="text-grey-600 hover:text-primary text-sm font-medium py-2" href="#catalog">แคตตาล็อก</a>
          <a className="text-grey-600 hover:text-primary text-sm font-medium py-2" href="#registration">เบิกหนังสือ</a>
          <a className="text-grey-600 hover:text-primary text-sm font-medium py-2" href="#suggest">แนะนำหนังสือ</a>
        </nav>
      )}
    </header>
  );
}
