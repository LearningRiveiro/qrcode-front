import Link from "next/link";
import React, { CSSProperties, MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  title?: string;
  href?: string; // Hacer opcional si es submit
  variant?:
    | "success"
    | "danger"
    | "warn"
    | "primary"
    | "secondary"
    | "disabled";
  size?: "xs" | "sm" | "md" | "lg" | "full";
  type?: "button" | "submit"; // Tipo de botón (submit o button)
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean; // Acción opcional
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const variantClasses = {
  success: "bg-green-600 hover:bg-green-700",
  danger: "bg-red-600 hover:bg-red-700",
  warn: "bg-yellow-600 hover:bg-yellow-700",
  primary: "bg-blue-600 hover:bg-blue-700",
  secondary: "bg-gray-600 hover:bg-gray-700",
  disabled: "cursor-not-allowed bg-gray-600 text-white",
};

const sizeClasses = {
  xs: "py-1 px-1 text-sm",
  sm: "py-1 px-2 text-sm",
  md: "py-2 px-4 text-md",
  lg: "py-3 px-6 text-lg",
  full: "w-full py-2 px-4",
};

const Button: React.FC<ButtonProps> = ({
  title,
  href,
  variant = "primary",
  size = "md",
  type = "button", // Predeterminado como "button"
  onClick,
  disabled = false,
  children,
  className = "",
  style, // Accepting style as prop
}) => {
  const baseClasses = "text-white font-bold rounded my-3";
  const variantClass = variantClasses[variant] || "";
  const sizeClass = sizeClasses[size] || "";
  const disabledClass = disabled ? "opacity-50 cursor-not-allowed" : "";

  const content = children || title;

  if (href) {
    return (
      <Link href={href}>
        <button
          className={`${baseClasses} ${variantClass} ${sizeClass} ${disabledClass} ${className}`}
          type={type}
          disabled={disabled}
          style={style}
          title={title}
        >
          {content}
        </button>
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClass} ${sizeClass} ${disabledClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
      title={title}
    >
      {content}
    </button>
  );
};

export default Button;
