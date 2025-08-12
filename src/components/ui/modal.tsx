interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
  height?: string;
}

export default function Modal({
  open,
  children,
  onClose,
  width = "580px",
  height = "174px",
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        style={{ width, height }}
        className="bg-white rounded-[24px] p-6 relative
                   shadow-[0px_10px_16px_-3px_rgba(15,17,20,0.06),0px_4px_6px_-2px_rgba(15,17,20,0.04)]
                   flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
