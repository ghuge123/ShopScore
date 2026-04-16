const Button = ({
  children,
  onClick,
  type = "button",
  className = "",
  variant = "primary",
  disabled = false
}) => {
  const baseStyle =
    "w-full py-2.5 px-4 rounded-lg font-semibold transition-all duration-300 shadow-sm";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    outline:
      "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;