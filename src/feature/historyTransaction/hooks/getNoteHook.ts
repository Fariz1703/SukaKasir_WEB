
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { getNote } from "../services/getNoteService";

export function useGetNoteHook() {
    const queryClient = useQueryClient();
    // const [data, setData] = useState<Transaction[]>([]);

    const {data , isLoading ,error , refetch} = useQuery({
        queryKey: ["note"],
        queryFn: getNote,
        staleTime: 5 * 60_000,
    })
    return{
        notes: data ?? [],
        noteLoading :isLoading,
        noteError : error as Error | null,
        fetchNote: async () => {await refetch()},
        clearNote: ()=> queryClient.setQueryData(["note"],[])
    }
}
