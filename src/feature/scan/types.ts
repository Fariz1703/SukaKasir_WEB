export type ModeKey = "sales" | "restock";

export interface Product {
    id: number
    category_id: number
    unit_id: number
    name: string
    sku: string
    image_key: string | null
    image_url: string
    unit_size: number
    sell_price: number
    stock: number
    created_at: string 
    updated_at: string
}

export type ProductList = Product[]

export interface CartItem {
    product: Product
    qty: number
}

export type CartItemList = CartItem[]