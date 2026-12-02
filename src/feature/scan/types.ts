export type ModeKey = "sales" | "restock";

export interface Product {
    id: number
    category_id: number
    category_name: string
    unit_id: number
    unit_name: string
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

export interface Category {
    name: string,
    description: string,
    id: number,
    created_at: string,
    updated_at: string
}

export type Categories = Category[]

export interface Unit {
    name: string,
    description: string,
    id: number,
    created_at: string,
    updated_at: string
}

export type Units = Unit[]

export interface CartItem {
    product: Product
    qty: number
}

export type CartItemList = CartItem[];

export interface TransactionItemSellPayload {
    quantity: number
    product_id: number
}

export interface CreateTransactionSellPayload {
    transaction_type_id: number
    total_Payment:number
    items: TransactionItemSellPayload[]
}