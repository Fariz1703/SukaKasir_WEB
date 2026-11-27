// feature/scan/hooks/useProducts.ts
import { useEffect, useState } from "react"
import type { ProductList } from "../types"
import { getProducts } from "../services/getItemService"

export function GetItem() {
    const [products, setProducts] = useState<ProductList>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        let cancelled = false

        getProducts()
            .then((data) => {
                if (!cancelled) setProducts(data)
            })
            .catch((e: Error) => {
                if (!cancelled) setError(e)
            })
            .finally(() => {
                if (!cancelled) setLoading(false)
            })

        return () => {
            cancelled = true
        }
    }, [])

    return { products, loading, error }
}