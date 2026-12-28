import { axiosInstance } from "@/lib/axios";
import { useUser } from "@/hooks/useUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const deleteUserAiHistory = async (deletedId: string) => {
    const res = await axiosInstance.delete('/ai-search-history', { data: { deletedId } })
    return res.data
}

export function useDeleteUserAiHistory() {
    const queryClient = useQueryClient()
    const user = useUser()

    return useMutation({
        mutationFn: deleteUserAiHistory,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ai-search-history', user?._id] })
        },
        onError: () => {
            toast.error('삭제 실패. 다시 시도해주세요')
        }
    })
}