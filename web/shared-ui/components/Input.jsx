export default function Input({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  value,
  onChange,
  error,
}) {
  const commonClasses = `w-full rounded-md border bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:outline-none focus:ring-2 ${
    error
      ? "border-red-500 focus:border-red-600 focus:ring-red-600/15"
      : "border-zinc-300 focus:border-green-700 focus:ring-green-700/15"
  }`;

  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={name}
          className="mb-1.5 block text-sm font-medium text-zinc-800"
        >
          {label}
          {required && <span className="text-red-600"> *</span>}
        </label>
      )}

      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={commonClasses}
          rows={4}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={commonClasses}
        />
      )}

      {error && (
        <p className="mt-1.5 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
