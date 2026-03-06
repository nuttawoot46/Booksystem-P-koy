export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="bg-grey-100 text-grey-400 text-[10px] font-bold px-2 py-1 rounded-[6px]">
        Out of Stock
      </span>
    );
  }
  if (stock <= 2) {
    return (
      <span className="bg-yellow-50 text-yellow-500 text-[10px] font-bold px-2 py-1 rounded-[6px]">
        Limited ({stock})
      </span>
    );
  }
  return (
    <span className="bg-green-50 text-green-500 text-[10px] font-bold px-2 py-1 rounded-[6px]">
      คงเหลือ ({stock})
    </span>
  );
}

export function StockBadgeThai({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="px-2 py-1 text-xs font-bold rounded-full bg-red-50 text-red-500">
        หมด
      </span>
    );
  }
  if (stock <= 5) {
    return (
      <span className="px-2 py-1 text-xs font-bold rounded-full bg-yellow-50 text-yellow-500">
        {stock} เล่ม
      </span>
    );
  }
  return (
    <span className="px-2 py-1 text-xs font-bold rounded-full bg-green-50 text-green-500">
      {stock} เล่ม
    </span>
  );
}
