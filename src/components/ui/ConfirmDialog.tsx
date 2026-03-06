"use client";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black-500/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[12px] shadow-2xl border border-grey-200 p-6 w-full max-w-sm">
        <h3 className="text-lg font-bold text-black-500 mb-2">{title}</h3>
        <p className="text-sm text-grey-600 mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 bg-grey-100 rounded-[10px] font-bold hover:bg-grey-200 transition-colors text-sm"
          >
            ยกเลิก
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 bg-red-500 text-white rounded-[10px] font-bold hover:bg-red-500/90 transition-colors text-sm"
          >
            ยืนยันลบ
          </button>
        </div>
      </div>
    </div>
  );
}
