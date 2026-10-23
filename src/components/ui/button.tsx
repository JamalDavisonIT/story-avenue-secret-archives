import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display uppercase tracking-wider cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-bone hover:-translate-y-0.5",
        ink: "bg-bone text-void border-2 border-bone shadow-[6px_6px_0_0_var(--crimson)] hover:shadow-[2px_2px_0_0_var(--crimson)] hover:translate-x-1 hover:translate-y-1",
        acid: "bg-acid text-void border-2 border-void shadow-[6px_6px_0_0_var(--bone)] hover:shadow-[2px_2px_0_0_var(--bone)] hover:translate-x-1 hover:translate-y-1",
        outline: "border-2 border-bone text-bone bg-transparent hover:bg-bone hover:text-void",
        ghost: "text-bone hover:text-acid",
        destructive: "bg-destructive text-destructive-foreground hover:opacity-90",
        secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
        link: "text-bone underline underline-offset-4 decoration-crimson hover:text-acid",
      },
      size: {
        default: "h-11 px-6 text-base",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
