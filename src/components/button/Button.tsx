import Link from "next/link";
import React, { CSSProperties, MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  title?: string;
  href?: string; // Optional if it's a submit button
  variant?:
    | "success"
    | "danger"
    | "warn"
    | "primary"
    | "secondary"
    | "disabled"
    | "transparent"; // Añadido transparent para el selector de cantidad
  size?: "xs" | "sm" | "md" | "lg" | "full";
  type?: "button" | "submit"; // Button type (submit or button)
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean; // Optional action
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  target?: string; // Optional for links
  rel?: string; // Optional for links
  // Additional props can be added as needed
}

// Colores basados en las variables CSS y el tema de salud
const variantClasses = {
  success: "bg-accent-green hover:bg-green-600",
  danger: "bg-red-600 hover:bg-red-700",
  warn: "bg-yellow-600 hover:bg-yellow-700",
  primary: "bg-primary-blue hover:bg-sky-600",
  secondary: "bg-secondary-blue hover:bg-cyan-600",
  disabled: "cursor-not-allowed bg-gray-500 text-white opacity-60 hover:bg-gray-500",
  transparent: "bg-transparent text-foreground hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-400 dark:border-gray-600"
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
  target, // Optional for links
  rel, // Optional for links
  variant = "primary",
  size = "md",
  type = "button", // Default to "button"
  onClick,
  disabled = false,
  children,
  className = "",
  style,
}) => {
  const baseClasses = "text-white rounded my-3 transition-all duration-200 ease-in-out flex items-center justify-center gap-2";
  const variantClass = variantClasses[variant] || "";
  const sizeClass = sizeClasses[size] || "";

  const finalVariantClass = disabled ? variantClasses.disabled : variantClass;
  
  // Cambiar el color del texto solo si no es un botón de color sólido (usamos transparent)
  const textColorClass = (variant === "transparent" || disabled) ? "text-foreground" : "text-white";

  const content = children || title;

  // Ajustar el color del texto para el estado disabled para que sea legible
  const finalTextColorClass = disabled ? "text-gray-200 dark:text-gray-300" : textColorClass;

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={`${sizeClass} ${finalVariantClass} ${baseClasses} ${className} ${finalTextColorClass}`} style={style} aria-disabled={disabled} onClick={disabled ? (e) => e.preventDefault() : onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`${baseClasses} ${finalVariantClass} ${sizeClass} ${className} ${finalTextColorClass}`}
      onClick={!disabled ? onClick : undefined} // Prevent click if disabled
      disabled={disabled}
      style={style}
      title={title}
      aria-disabled={disabled} // Accessibility improvement
    >
      {content}
    </button>
  );
};

export default Button;
