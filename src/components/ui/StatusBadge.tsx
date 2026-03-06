const statusConfig: Record<string, { color: string; label: string }> = {
  pending: { color: "blue", label: "รอดำเนินการ" },
  approved: { color: "green", label: "อนุมัติแล้ว" },
  rejected: { color: "red", label: "ปฏิเสธ" },
  delivered: { color: "green", label: "จัดส่งสำเร็จ" },
};

const colorClasses: Record<string, string> = {
  blue: "text-primary-500",
  green: "text-green-500",
  red: "text-red-500",
  orange: "text-orange-500",
};

const dotClasses: Record<string, string> = {
  blue: "bg-primary-500",
  green: "bg-green-500",
  red: "bg-red-500",
  orange: "bg-orange-500",
};

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { color: "blue", label: status };
  return (
    <span className={`flex items-center gap-1.5 ${colorClasses[config.color]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotClasses[config.color]}`}></span>
      {config.label}
    </span>
  );
}
