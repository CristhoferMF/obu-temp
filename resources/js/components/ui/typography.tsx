import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

export function TypographyP({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("leading-7 [&:not(:first-child)]:mt-6", className)}>
      {children}
    </p>
  )
}

export function TypographySmall({ children, className,asChild = false}: { children: React.ReactNode; className?: string,asChild?: boolean }) {

      const Comp = asChild ? Slot : "small"
  return (
    <Comp
      data-slot="small"
      className={cn("text-sm leading-none", className)}>{children}</Comp>
  )
}
