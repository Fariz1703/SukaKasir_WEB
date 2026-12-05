import type {
    CartItemList,
    CreateTransactionSellPayload,
} from "../types"


type props = {
    cart_payload: CartItemList,
    total_payment: number
}

export function buildTransactionSellPayload({ cart_payload, total_payment }: props):
    CreateTransactionSellPayload {
    if (cart_payload.length === 0) throw new Error("Keranjang kosong")

    if( total_payment < cart_payload.reduce((acc, { product, qty }) => acc + product.sell_price * qty, 0)) {
        throw new Error("Pembayaran kurang")
    }
    return {
        transaction_type_id: 1,
        total_Payment: total_payment,
        items: cart_payload.map(({ product, qty }) => ({
            product_id: product.id,
            quantity: qty,
        })),
    }
}