import { cn } from "@/lib/utils"

export const inputCls = cn(
  "w-full bg-muted border border-input rounded-control px-3 py-2.5 text-body text-foreground",
  "placeholder:text-muted-foreground",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:border-border",
  "transition-all duration-200 font-mono tracking-wide",
)
