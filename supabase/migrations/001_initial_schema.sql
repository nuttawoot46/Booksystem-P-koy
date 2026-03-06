-- ============================================
-- Corporate Book Library - Initial Schema
-- ============================================

-- 1. Books Table
CREATE TABLE books (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title         TEXT NOT NULL,
  author        TEXT,
  category      TEXT,
  description   TEXT,
  cover_image   TEXT,
  stock         INTEGER NOT NULL DEFAULT 0,
  price         NUMERIC(10,2) DEFAULT 0,
  purchase_date DATE,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- 2. Borrow Requests Table
CREATE TABLE borrow_requests (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  borrower_name  TEXT NOT NULL,
  department     TEXT NOT NULL,
  book_id        UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  borrow_date    DATE NOT NULL,
  status         TEXT NOT NULL DEFAULT 'pending'
                   CHECK (status IN ('pending', 'approved', 'rejected', 'delivered')),
  created_at     TIMESTAMPTZ DEFAULT now()
);

-- 3. Book Suggestions Table
CREATE TABLE book_suggestions (
  id                    UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  book_title            TEXT NOT NULL,
  author                TEXT,
  reason                TEXT,
  suggester_name        TEXT NOT NULL,
  suggester_department  TEXT,
  status                TEXT NOT NULL DEFAULT 'pending'
                          CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at            TIMESTAMPTZ DEFAULT now()
);

-- 4. Reviews Table
CREATE TABLE reviews (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  book_id       UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  reviewer_name TEXT NOT NULL,
  rating        INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment       TEXT,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- 5. View: Books with Ratings
CREATE VIEW books_with_ratings AS
SELECT
  b.*,
  COALESCE(AVG(r.rating), 0)::NUMERIC(3,2) AS avg_rating,
  COUNT(r.id)::INTEGER AS review_count
FROM books b
LEFT JOIN reviews r ON r.book_id = b.id
GROUP BY b.id;

-- 6. Indexes
CREATE INDEX idx_borrow_requests_book_id ON borrow_requests(book_id);
CREATE INDEX idx_borrow_requests_status ON borrow_requests(status);
CREATE INDEX idx_borrow_requests_department ON borrow_requests(department);
CREATE INDEX idx_borrow_requests_created_at ON borrow_requests(created_at);
CREATE INDEX idx_reviews_book_id ON reviews(book_id);
CREATE INDEX idx_book_suggestions_status ON book_suggestions(status);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

-- Enable RLS
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE borrow_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE book_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Books: public read, authenticated write
CREATE POLICY "Public can read books" ON books FOR SELECT USING (true);
CREATE POLICY "Authenticated can insert books" ON books FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated can update books" ON books FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated can delete books" ON books FOR DELETE TO authenticated USING (true);

-- Borrow Requests: anyone can insert, authenticated can read/update
CREATE POLICY "Anyone can create borrow requests" ON borrow_requests FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can read borrow requests" ON borrow_requests FOR SELECT USING (true);
CREATE POLICY "Authenticated can update borrow requests" ON borrow_requests FOR UPDATE TO authenticated USING (true);

-- Book Suggestions: anyone can insert, authenticated can read/update
CREATE POLICY "Anyone can create suggestions" ON book_suggestions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Authenticated can read suggestions" ON book_suggestions FOR SELECT USING (true);
CREATE POLICY "Authenticated can update suggestions" ON book_suggestions FOR UPDATE TO authenticated USING (true);

-- Reviews: public read, anyone can insert, authenticated can delete
CREATE POLICY "Public can read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Anyone can create reviews" ON reviews FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Authenticated can delete reviews" ON reviews FOR DELETE TO authenticated USING (true);

-- ============================================
-- RPC Functions
-- ============================================

-- Decrement book stock when borrow is delivered
CREATE OR REPLACE FUNCTION decrement_book_stock(book_uuid UUID)
RETURNS void AS $$
BEGIN
  UPDATE books SET stock = stock - 1 WHERE id = book_uuid AND stock > 0;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
