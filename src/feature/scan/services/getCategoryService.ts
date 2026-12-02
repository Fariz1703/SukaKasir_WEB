// feature/scan/service/productService.ts
import type { ApiResponse } from "../../../types/apiResponse"
import type { Categories } from "../types"


export async function getCategories(): Promise<Categories> {
    const res = await fetch(`https://suka-kasir-backend.vercel.app/web/api/categories`)

    if (!res.ok) {
        throw new Error(`Gagal memuat produk (HTTP ${res.status})`)
    }

    const json: ApiResponse<Categories> = await res.json()
    return json.data  
}
