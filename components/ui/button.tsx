import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-gold text-obsidian hover:bg-gold-hover",
        dark: "bg-obsidian text-ink-light hover:bg-charcoal border border-hairline-dark",
        outline:
          "border border-hairline bg-transparent text-ink hover:bg-ivory/80 hover:border-gold-text/40",
        outlineDark:
          "border border-gold/50 bg-transparent text-ink-light hover:border-gold hover:bg-gold/10",
        whatsapp:
          "bg-whatsapp text-obsidian font-semibold hover:bg-[#20BD5A]",
        ghost: "hover:bg-black/5 text-ink",
        ghostDark: "hover:bg-white/10 text-ink-light",
        link: "text-gold-text underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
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
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
