import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm hover:opacity-90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 hover:shadow-md hover:shadow-destructive/15",
        outline:
          "border border-white/70 dark:border-white/15 bg-white/65 dark:bg-white/10 backdrop-blur-md hover:bg-white/90 dark:hover:bg-white/20 text-foreground",
        secondary:
          "bg-secondary/80 text-secondary-foreground shadow-xs hover:bg-secondary",
        ghost:
          "hover:bg-white/50 dark:hover:bg-white/10 hover:text-foreground",
        link:
          "text-primary underline-offset-4 hover:underline",
        glass:
          "glass-subtle text-foreground hover:bg-white/80 shadow-xs border border-white/60 backdrop-blur-md",
        gradient:
          "bg-gradient-to-r from-rose-800 via-[#722f37] to-rose-950 text-white shadow-md shadow-rose-900/25 hover:from-rose-700 hover:via-[#881337] hover:to-rose-900 hover:shadow-lg hover:shadow-rose-900/35",
        fintech:
          "bg-neutral-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm hover:bg-neutral-800 dark:hover:bg-white/95",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-11 rounded-lg px-8 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>;
      return React.cloneElement(child, {
        className: cn(buttonVariants({ variant, size, className }), child.props.className),
        ...props,
      });
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
