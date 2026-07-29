"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "solid" | "gradient" | "bordered";
  hover?: boolean;
  animate?: boolean;
  delay?: number;
}

export default function Card({
  className,
  variant = "glass",
  hover = true,
  animate = true,
  delay = 0,
  children,
  ...props
}: CardProps) {
  const variants = {
    glass: "glass rounded-2xl p-6",
    solid: "bg-surface rounded-2xl p-6 border border-border",
    gradient: "bg-gradient-card rounded-2xl p-6 border border-primary/20",
    bordered: "bg-surface rounded-2xl p-6 border border-border-light",
  };

  return (
    <div
      className={cn(
        variants[variant],
        hover && "card-hover cursor-default",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
