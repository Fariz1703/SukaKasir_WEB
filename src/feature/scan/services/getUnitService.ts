// feature/scan/service/productService.ts
import type { Units } from "../types"
import type { ApiResponse } from "../../../types/apiResponse"


export async function GeUnit(): Promise<Units> {
    const res = await fetch(`https://suka-kasir-backend.vercel.app/web/api/units`)

    if (!res.ok) {
        throw new Error(`Gagal memuat produk (HTTP ${res.status})`)
    }

    const json: ApiResponse<Units> = await res.json()
    return json.data  
}
