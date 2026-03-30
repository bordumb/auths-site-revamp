'use client'

import * as React from "react"
import { cn } from "@/lib/utils"

interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const Sheet = React.forwardRef<HTMLDivElement, SheetProps>(
  ({ className, open, onOpenChange, children, ...props }, ref) => {
    React.useEffect(() => {
      if (open) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
      return () => {
        document.body.style.overflow = ''
      }
    }, [open])

    React.useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && open) {
          onOpenChange?.(false)
        }
      }
      window.addEventListener('keydown', handleEscape)
      return () => window.removeEventListener('keydown', handleEscape)
    }, [open, onOpenChange])

    return (
      <div
        ref={ref}
        className={cn(
          "fixed inset-0 z-[99] transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
          className
        )}
        {...props}
      >
        <div
          className={cn("absolute inset-0 bg-black/50 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
          onClick={() => onOpenChange?.(false)}
        />
        <div className={cn("absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-lg transition-transform duration-300 ease-out", open ? "translate-x-0" : "translate-x-full")}>
          {children}
        </div>
      </div>
    )
  }
)
Sheet.displayName = "Sheet"

export { Sheet }
