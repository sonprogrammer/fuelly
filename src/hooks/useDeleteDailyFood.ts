import {axiosInstance} from '@/lib/axios'
import { useUserStore } from '@/store/userStore'
import useMutationOnce from '@/hooks/useMutationOnce'
import { useQueryClient } from '@tanstack/react-query'

const deleteDailyFood = async(mealId: string) => {
    const res = await axiosInstance.delete('/delete-food-from-today-meal',{data: {_id: mealId}})

    return res.data
}

const useDeleteDailyFood = () => {
    const queryClient = useQueryClient()
    const user = useUserStore(state=> state.user)

    return useMutationOnce({
        mutationKey: ['deleteDailyFood'],
        mutationFn: deleteDailyFood,
        onSuccess: () => {
            // 통계는 7일, 30일을 모두 새로 불러온다
            queryClient.invalidateQueries({queryKey: ['allMeals']})
            return queryClient.invalidateQueries({queryKey: ['todayMeal', user?._id]})
        }
    })
}


export default useDeleteDailyFood