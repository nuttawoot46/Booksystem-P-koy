export interface Book {
  id: string;
  title: string;
  author: string | null;
  category: string | null;
  description: string | null;
  cover_image: string | null;
  stock: number;
  price: number;
  purchase_date: string | null;
  created_at: string;
  avg_rating?: number;
  review_count?: number;
}

export interface BorrowRequest {
  id: string;
  borrower_name: string;
  department: string;
  book_id: string;
  borrow_date: string;
  status: "pending" | "approved" | "rejected" | "delivered";
  created_at: string;
  book?: Book;
  book_title?: string;
}

export interface BookSuggestion {
  id: string;
  book_title: string;
  author: string | null;
  reason: string | null;
  suggester_name: string;
  suggester_department: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export interface Review {
  id: string;
  book_id: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
  book?: Book;
  book_title?: string;
}

export interface DashboardStats {
  total_books: number;
  borrows_this_month: number;
  popular_book: { title: string; count: number } | null;
  pending_items: number;
}
