export default function Button({
  children,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  onClick,
  className = "",
}) {
  const variants = {
    primary:
      "bg-green-800 text-white hover:bg-green-900 focus-visible:outline-green-800",
    secondary:
      "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus-visible:outline-zinc-500",
    outline:
      "border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50 focus-visible:outline-zinc-500",
    light:
      "bg-white text-green-900 hover:bg-zinc-100 focus-visible:outline-white",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] || variants.primary} ${className}`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
