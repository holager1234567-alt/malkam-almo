import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-gold text-white hover:bg-gold-dark shadow-sm',
        outline:
          'border border-ink/25 bg-transparent text-ink hover:bg-ink/5',
        soft: 'bg-cream text-ink hover:bg-cream-dark',
        sage: 'bg-sage text-white hover:bg-sage-dark',
        link: 'rounded-none bg-transparent p-0 text-ink underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-7 py-2',
        sm: 'h-9 px-5 text-sm',
        lg: 'h-12 px-8 text-base',
        wide: 'h-12 w-full px-8 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
