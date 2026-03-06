export function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "base" }) {
  const textSize = size === "sm" ? "text-sm" : "text-base";
  return (
    <div className="flex items-center text-yellow-500">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`material-symbols-outlined ${textSize} ${star <= rating ? "FILL-1" : ""}`}
        >
          star
        </span>
      ))}
    </div>
  );
}
