import { ButtonVariant, ButtonSize } from "./Button.types"

export const variantClasses: Record<ButtonVariant, string> = {
  primary: "border-2 border-border bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "border-2 border-border bg-background text-foreground hover:bg-hover",
  danger: "border-2 border-destructive bg-destructive text-destructive-foreground hover:opacity-90",
}

export const sizeClasses: Record<ButtonSize, string> = {
  small: "h-[var(--size-sm)] px-3 text-label font-semibold",
  medium: "h-[var(--size-md)] px-4 text-label font-semibold",
  large: "h-[var(--size-lg)] px-5 text-label font-semibold",
}

export const iconOnlySizeClasses: Record<ButtonSize, string> = {
  small: "h-[var(--size-sm)] w-[var(--size-sm)] px-0",
  medium: "h-[var(--size-md)] w-[var(--size-md)] px-0",
  large: "h-[var(--size-lg)] w-[var(--size-lg)] px-0",
}
