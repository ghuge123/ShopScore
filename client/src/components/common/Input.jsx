const Input = ({
  placeholder,
  type = "text",
  value,
  onChange,
  required = false,
  minLength,
  maxLength,
  className = ""
}) => {
  return (
    <input
      className={`w-full bg-white border border-gray-300 text-gray-900 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-400 mb-4 shadow-sm ${className}`}
      placeholder={placeholder}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      minLength={minLength}
      maxLength={maxLength}
    />
  );
};

export default Input;