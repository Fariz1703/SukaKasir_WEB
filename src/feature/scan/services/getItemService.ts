// feature/scan/service/productService.ts
import type { ProductList } from "../types"

const DUMMY_PRODUCTS: ProductList = [
    {
        id: 1,
        category_id: 1,
        unit_id: 1,
        name: "Pocari Sweat",
        sku: "01234",
        image_key: null,
        image_url: "https://placehold.co/200x200?text=Pocari",
        unit_size: 0,
        sell_price: 7000,
        stock: 9970,
        created_at: "2026-10-18T06:14:23.695778",
        updated_at: "2026-11-01T11:14:21.388737",
    },
    {
        id: 2,
        category_id: 1,
        unit_id: 1,
        name: "Teh Botol",
        sku: "01235",
        image_key: null,
        image_url: "https://placehold.co/200x200?text=Teh+Botol",
        unit_size: 0,
        sell_price: 5000,
        stock: 120,
        created_at: "2026-10-18T06:14:23.695778",
        updated_at: "2026-11-01T11:14:21.388737",
    },
    {
        id: 3,
        category_id: 2,
        unit_id: 1,
        name: "Indomie Goreng",
        sku: "01236",
        image_key: null,
        image_url: "https://placehold.co/200x200?text=Indomie",
        unit_size: 0,
        sell_price: 3500,
        stock: 0, // stok habis, berguna untuk tes tampilan
        created_at: "2026-10-18T06:14:23.695778",
        updated_at: "2026-11-01T11:14:21.388737",
    },
    {
        id: 4,
        category_id: 3,
        unit_id: 2,
        name: "Roti Tawar",
        sku: "01237",
        image_key: null,
        image_url: "https://placehold.co/200x200?text=Roti",
        unit_size: 0,
        sell_price: 16000,
        stock: 15,
        created_at: "2026-10-18T06:14:23.695778",
        updated_at: "2026-11-01T11:14:21.388737",
    },
]

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getProducts(): Promise<ProductList> {
    await wait(500) 
    return DUMMY_PRODUCTS
}