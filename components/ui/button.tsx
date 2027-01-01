import { tr } from "../../lib/i18n";
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "bs-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      // The raised button of the site (app/globals.css, `.bs-btn`).
      variant: {
        default: "bs-btn-p",
        destructive: "bs-btn-bad",
        outline: "bs-btn-s",
        secondary: "bs-btn-s",
        ghost: "bs-btn-t",
        link: "bs-btn-t",
        dark: "bs-btn-p",
        transparent: "bs-btn-s",
      },
      size: {
        default: "",
        sm: "bs-btn-sm",
        lg: "bs-btn-lg",
        icon: "h-10 w-10 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = tr("components.ui.button.button")

export { Button, buttonVariants }
