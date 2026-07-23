import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger";
}

const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        "px-5 py-2 rounded-lg font-medium transition",
        {
          "bg-blue-600 hover:bg-blue-700 text-white":
            variant === "primary",

          "border hover:bg-gray-100":
            variant === "secondary",

          "bg-red-600 hover:bg-red-700 text-white":
            variant === "danger",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;