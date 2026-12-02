// hooks/getItemHook.ts
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { GeUnit } from "../services/getUnitService"

export function GetUnit() {
    const queryClient = useQueryClient()

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["units"],
        queryFn: GeUnit,
        staleTime: 5 * 60_000,
    })

    return {
        units: data ?? [],
        unitLoading: isLoading,
        unitError: error as Error | null,
        fetchunit: async () => {
            await refetch()
        },
        clearUnit: () => queryClient.setQueryData(["units"], []),
    }
}