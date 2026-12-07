import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { PaginationProps } from "./Pagination.types"
import { btnBase } from "./Pagination.styles"

function buildRange(start: number, end: number): number[] {
  const result: number[] = []
  for (let i = start; i <= end; i++) result.push(i)
  return result
}

function getPageNumbers(current: number, total: number, siblings: number): (number | "ellipsis")[] {
  const totalSlots = siblings * 2 + 5

  if (total <= totalSlots) return buildRange(1, total)

  const leftSibling = Math.max(current - siblings, 1)
  const rightSibling = Math.min(current + siblings, total)

  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < total - 1

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftCount = siblings * 2 + 3
    return [...buildRange(1, leftCount), "ellipsis", total]
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightCount = siblings * 2 + 3
    return [1, "ellipsis", ...buildRange(total - rightCount + 1, total)]
  }

  return [1, "ellipsis", ...buildRange(leftSibling, rightSibling), "ellipsis", total]
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = getPageNumbers(currentPage, totalPages, siblingCount)

  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-center gap-1", className)}>
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className={cn(
          btnBase,
          "w-[var(--size-sm)] h-[var(--size-sm)] text-muted-foreground hover:text-foreground hover:bg-accent",
          "disabled:opacity-30 disabled:pointer-events-none",
        )}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((page, i) =>
        page === "ellipsis" ? (
          <span key={`e${i}`} className="w-[var(--size-sm)] h-[var(--size-sm)] inline-flex items-center justify-center text-muted-foreground text-label select-none">
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={cn(
              btnBase,
              "min-w-[var(--size-sm)] h-[var(--size-sm)] px-2",
              page === currentPage
                ? "bg-primary text-primary-foreground border-2 border-border"
                : "text-muted-foreground hover:text-foreground hover:bg-accent",
            )}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className={cn(
          btnBase,
          "w-[var(--size-sm)] h-[var(--size-sm)] text-muted-foreground hover:text-foreground hover:bg-accent",
          "disabled:opacity-30 disabled:pointer-events-none",
        )}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  )
}
