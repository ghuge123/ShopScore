const Select = ({ value, onChange, options, className = "" }) => {
  return (
    <select
      className={`w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4 shadow-sm ${className}`}
      value={value}
      onChange={onChange}
    >
      {options.map((opt, idx) => (
        <option key={idx} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Select;