"use client";

import { useState } from "react";
import { Book } from "@/lib/types/database";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { BookCatalog } from "@/components/landing/BookCatalog";
import { BorrowForm } from "@/components/landing/BorrowForm";
import { SuggestionForm } from "@/components/landing/SuggestionForm";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header onSearch={setSearchQuery} />
      <main className="max-w-7xl mx-auto px-4 md:px-10 w-full">
        <HeroSection />
        <BookCatalog searchQuery={searchQuery} onSelectBook={setSelectedBook} />
        <section className="grid grid-cols-1 gap-10 py-16 border-t border-grey-200 max-w-4xl mx-auto w-full">
          <BorrowForm selectedBook={selectedBook} />
          <SuggestionForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}
