// feature/scan/service/productService.ts
import type { ProductList } from "../types"
import type { ApiResponse } from "../../../types/apiResponse"


export async function getProducts(): Promise<ProductList> {
    const res = await fetch(`https://suka-kasir-backend.vercel.app/web/api/products`)

    if (!res.ok) {
        throw new Error(`Gagal memuat produk (HTTP ${res.status})`)
    }

    const json: ApiResponse<ProductList> = await res.json()
    return json.data  
}
