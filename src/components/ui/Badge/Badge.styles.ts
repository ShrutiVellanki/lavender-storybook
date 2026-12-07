import { BadgeVariant } from "./Badge.types"

export const variantClasses: Record<BadgeVariant, string> = {
  primary: "border-border bg-primary text-primary-foreground",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  danger: "border-destructive bg-transparent text-destructive",
  success: "border-success bg-transparent text-success",
  warning: "border-warning bg-transparent text-warning",
}
