import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "translucent" | "icon";
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-on-primary rounded-pill px-lg py-sm hover:scale-[0.98] transition-transform",
      secondary: "bg-surface-1 text-ink rounded-pill px-lg py-sm hover:bg-surface-2 transition-colors",
      translucent: "bg-surface-2/80 backdrop-blur-md text-ink rounded-xxl px-md py-xs hover:bg-surface-2 transition-colors",
      icon: "bg-surface-1 text-ink rounded-full w-[40px] h-[40px] flex items-center justify-center hover:bg-surface-2 transition-colors",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "button-text inline-flex items-center justify-center whitespace-nowrap outline-none",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
