// hooks/getItemHook.ts
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { getProducts } from "../services/getItemService"

export function GetItem() {
    const queryClient = useQueryClient()

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
        staleTime: 5 * 60_000,
    })

    return {
        products: data ?? [],
        productLoading: isLoading,
        productError: error as Error | null,
        fetchProducts: async () => {
            await refetch()
        },
        clearItem: () => queryClient.setQueryData(["products"], []),
    }
}