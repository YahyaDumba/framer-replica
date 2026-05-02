import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "surface-1" | "surface-2" | "gradient-violet" | "gradient-magenta" | "gradient-orange" | "gradient-coral";
  children?: React.ReactNode;
}

export const Card = ({ className, variant = "surface-1", children, ...props }: CardProps) => {
  const variants = {
    "surface-1": "bg-surface-1 rounded-xl p-lg border border-hairline",
    "surface-2": "bg-surface-2 rounded-xl p-lg border border-hairline",
    "gradient-violet": "bg-gradient-violet rounded-xxl p-xl text-ink",
    "gradient-magenta": "bg-gradient-magenta rounded-xxl p-xl text-ink",
    "gradient-orange": "bg-gradient-orange rounded-xxl p-xl text-ink",
    "gradient-coral": "bg-gradient-coral rounded-xxl p-xl text-ink",
  };

  const isGradient = variant.startsWith("gradient-");

  return (
    <div
      className={cn(
        variants[variant],
        isGradient ? "subhead" : "body-default",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
