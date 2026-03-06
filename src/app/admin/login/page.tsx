"use client";

import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  async function signInWithMicrosoft() {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "azure",
      options: {
        scopes: "email profile openid",
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });
    if (error) {
      console.error("Login error:", error);
    }
  }

  return (
    <div className="min-h-screen bg-background-light flex items-center justify-center p-4">
      <div className="bg-white rounded-[12px] shadow-xl border border-grey-200 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Image
            src="https://i.ibb.co/4wdW4yvd/ICP-ladda-logo-01-Copy.png"
            alt="ICP Ladda"
            width={160}
            height={54}
            className="h-12 w-auto mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-black-500">ระบบเบิกหนังสือ</h1>
          <p className="text-grey-500 text-sm mt-2">เข้าสู่ระบบผู้ดูแลระบบ</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-500/20 rounded-[10px] text-red-500 text-sm text-center">
            เกิดข้อผิดพลาดในการเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง
          </div>
        )}

        <button
          onClick={signInWithMicrosoft}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-[#2F2F2F] text-white rounded-[10px] font-semibold hover:bg-[#1a1a1a] transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 21 21" fill="none">
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
          </svg>
          Sign in with Microsoft
        </button>

        <p className="text-center text-xs text-grey-400 mt-6">
          สำหรับผู้ดูแลระบบเท่านั้น
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background-light flex items-center justify-center">
        <div className="animate-pulse text-grey-400">กำลังโหลด...</div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
