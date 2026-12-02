// hooks/getItemHook.ts
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { getCategories } from "../services/getCategoryService"

export function GetCategory() {
    const queryClient = useQueryClient()

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["categories"],
        queryFn: getCategories,
        staleTime: 5 * 60_000,
    })

    return {
        categories: data ?? [],
        categoryLoading: isLoading,
        categoryError: error as Error | null,
        fetchCategory: async () => {
            await refetch()
        },
        clearCategory: () => queryClient.setQueryData(["categories"], []),
    }
}