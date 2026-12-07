import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { LoadingProps } from "./Loading.types"

export function Loading({
  message = "Loading...",
  className,
  fullScreen = true,
}: LoadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center bg-background",
        fullScreen && "min-h-screen",
        !fullScreen && "py-12",
        className,
      )}
    >
      <Loader2 className="w-8 h-8 text-foreground animate-spin" />
      <p className="mt-3 text-body text-muted-foreground">{message}</p>
    </div>
  )
}
