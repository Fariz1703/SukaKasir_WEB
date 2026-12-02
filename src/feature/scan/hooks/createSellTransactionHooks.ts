// feature/scan/hooks/useCreateTransaction.ts
import { useState, useCallback } from "react"
import type { CreateTransactionSellPayload } from "../types"
import { createTransaction } from "../services/postTransactionService"
import { useQueryClient } from "@tanstack/react-query"


export function useCreateSellTransaction() {
    const [Transactionloading, setTransactionloading] = useState(false)
    const [error, setError] = useState<Error | null>(null)
    const queryClient = useQueryClient()

    const submit = useCallback(async (payload: CreateTransactionSellPayload) => {
        setTransactionloading(true)
        setError(null)
        try {
            const data = await createTransaction(payload)
            await queryClient.invalidateQueries({ queryKey: ["products"] })
            return data
        } catch (e) {
            const err = e instanceof Error ? e : new Error("Terjadi kesalahan")
            setError(err)
            throw err
        } finally {
            setTransactionloading(false)
        }
    }, [queryClient])

    return { submit, Transactionloading, error }
}