import type { TransactionStatus } from "./TransactionList.types"

export const statusVariant: Record<TransactionStatus, string> = {
  succeeded: "text-success",
  pending: "text-warning",
  failed: "bg-destructive/10 text-destructive",
}
