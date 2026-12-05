const FormField = ({ label, name, error, children, ...inputProps }) => (
  <div>
    <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
      {label}
    </label>
    {children ?? (
      <input
        id={name}
        name={name}
        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 ${
          error
            ? "border-red-400 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
        {...inputProps}
      />
    )}
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

export default FormField;
