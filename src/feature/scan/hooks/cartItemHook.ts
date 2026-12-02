import { useState } from "react"
import type { CartItem, Product } from "../types"

export function useCart() {
    const [cart, setCart] = useState<CartItem[]>([])

    const [paymentReceive, setPaymentReceive] = useState<number>(0)

    const addPaymentReceive = (number:number) =>{
        setPaymentReceive((prev)=> prev+number)
    }

    const exactPayment = () =>{
        setPaymentReceive(totalPrice)
    }

    const changePayment = (number:number)=>{
        return number - totalPrice
    }

    const addItem = (product: Product) => {
        setCart((item) => {
            const exist = item.find((cart) => cart.product.id === product.id)
            if (exist) {
                return item.map((cart) =>
                    cart.product.id === product.id ? { ...cart, qty: cart.qty + 1 } : cart
                )
            }
            return [...item, { product, qty: 1 }]
        })
    }


    const deleteItem = (product:Product)=>
        setCart((items)=> items.filter((item)=>item.product.id !== product.id))

    const plusItem = (product: Product) => {
        setCart((item) => {
            return item.map((cart) =>
                cart.product.id === product.id ? { ...cart, qty: cart.qty + 1 } : cart
            )
        }
        )
    }

    const minusItem = (product: Product) => {
        setCart((items) => {
            const target = items.find((item) => item.product.id === product.id)
            if (!target)
                return items
            if (target.qty === 1) {
                return items.filter((item) => item.product.id !== product.id)
            }
            return items.map((cart) =>
                cart.product.id === product.id ? { ...cart, qty: cart.qty - 1 } : cart
            )
        }
        )
    }

    const clearcart = () => setCart([])

    const totalItem = cart.reduce((sum, c) => sum+c.qty, 0)
    const totalPrice = cart.reduce((sum, c) => sum + c.qty * c.product.sell_price, 0)

    return { cart, addItem, clearcart, plusItem, minusItem, deleteItem,totalItem, totalPrice ,paymentReceive,addPaymentReceive,changePayment,exactPayment}
}