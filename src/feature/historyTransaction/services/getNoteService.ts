import type { Transaction, TransactionListResponse } from "../types"


export async function getNote(): Promise<Transaction[]> {
    const res = await fetch(`https://suka-kasir-backend.vercel.app/web/api/get_note_transactions`)

    if (!res.ok) {
        throw new Error(`Gagal memuat produk (HTTP ${res.status})`)
    }

    const json: TransactionListResponse= await res.json()
    return json.data.response  
}
