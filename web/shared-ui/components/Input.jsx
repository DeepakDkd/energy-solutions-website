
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
  const commonClasses =
    "w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-green-600";

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="mb-1 block font-medium">
          {label}
          {required && <span className="text-red-500"> *</span>}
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
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
