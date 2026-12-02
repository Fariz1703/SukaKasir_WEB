import type { CreateTransactionSellPayload } from "../types"
import type { ApiResponse } from "../../../types/apiResponse"

export async function createTransaction(payload: CreateTransactionSellPayload) {
    const res = await fetch(`https://suka-kasir-backend.vercel.app/web/api/create_transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    })

    if (!res.ok) {
        const err = await res.json().catch(() => null)
        throw new Error(err?.message ?? `HTTP ${res.status}`)
    }

    const json: ApiResponse<unknown> = await res.json()
    return json.data
}