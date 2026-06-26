"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg" | "xl";
  glow?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", glow = false, children, ...props }, ref) => {
    const base = "relative inline-flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer select-none overflow-hidden rounded-xl";

    const variants = {
      primary: "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90",
      secondary: "bg-gradient-to-r from-secondary to-accent text-white hover:opacity-90",
      outline: "border border-white/20 text-white hover:border-primary hover:bg-primary/10 backdrop-blur-sm",
      ghost: "text-white/70 hover:text-white hover:bg-white/10",
      glass: "bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm gap-1.5",
      md: "px-6 py-3 text-base gap-2",
      lg: "px-8 py-4 text-lg gap-2.5",
      xl: "px-10 py-5 text-xl gap-3",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={cn(
          base,
          variants[variant],
          sizes[size],
          glow && "shadow-glow",
          className
        )}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        {glow && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl" />
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;
