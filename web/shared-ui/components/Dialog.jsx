export default function Dialog({
  open,
  title,
  children,
  onClose,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="w-full max-w-lg rounded-lg border border-zinc-200 bg-white p-6 shadow-lg"
      >
        <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-3">
          <h2 id="dialog-title" className="text-lg font-semibold text-zinc-900">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="cursor-pointer rounded-md px-2 py-0.5 text-xl leading-none text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          >
            &times;
          </button>
        </div>

        <div className="text-sm text-zinc-600">{children}</div>
      </div>
    </div>
  );
}
