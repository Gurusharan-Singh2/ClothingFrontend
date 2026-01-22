import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import React from "react";

const buttonVariants = {
  primary: "bg-neutral-900 text-white hover:bg-neutral-800 active:scale-[0.98]",
  secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 active:scale-[0.98]",
  outline: "border border-neutral-200 bg-transparent hover:bg-neutral-50 text-neutral-900",
  ghost: "bg-transparent hover:bg-neutral-100 text-neutral-900",
};

const Button = React.forwardRef(
  ({ className, variant = "primary", size = "default", isLoading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-neutral-400 disabled:opacity-50 disabled:pointer-events-none",
          buttonVariants[variant],
          size === "default" && "h-10 px-4 py-2 text-sm",
          size === "sm" && "h-8 px-3 text-xs",
          size === "lg" && "h-12 px-8 text-base",
          size === "icon" && "h-10 w-10",
          isLoading && "cursor-not-allowed",
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
