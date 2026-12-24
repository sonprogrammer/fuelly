import useMutationOnce from '@/hooks/useMutationOnce'
import { useQueryClient } from '@tanstack/react-query'
import { axiosInstance } from '@/lib/axios'
import { HEART_KEY, refetchSavedFoods } from '@/lib/refetch-saved-foods'
import { toggleSavedFood } from '@/lib/toggle-saved-food'
import { toast } from 'react-hot-toast'
import { useUserStore } from '@/store/userStore'
import type { Food, SavedFood } from '@/types/food'


const toggleSaveFood = async(foodId: string) => {
    const res = await axiosInstance.post('/toggle-save-food', {foodId})
    return res.data
}


const useToggleSaveFood = () => {
    const queryClient = useQueryClient()
    const user = useUserStore(state => state.user)
    const savedFoodsKey = ['savedFoods', user?._id]

    const toggleOnScreen = (target: SavedFood) => {
        queryClient.setQueryData<SavedFood[]>(savedFoodsKey, savedFoods => savedFoods && toggleSavedFood(savedFoods, target))
    }

    return useMutationOnce({
        mutationKey: [HEART_KEY, 'toggle'],
        mutationFn: toggleSaveFood,
        // 서버의 답을 기다리지 않고 하트부터 바꾼다
        onMutate: async (foodId) => {
            await queryClient.cancelQueries({ queryKey: savedFoodsKey })

            const saved = queryClient.getQueryData<SavedFood[]>(savedFoodsKey)?.find(({ food }) => food._id === foodId)
            const food = queryClient.getQueryData<Food[]>(['nomalFoods', user?._id])?.find(({ _id }) => _id === foodId)
            const target = saved ?? (food && user?._id ? { _id: foodId, savedUser: user._id, food } : undefined)

            if (target) toggleOnScreen(target)
            return { target }
        },
        onError: (error, _foodId, context) => {
            if (context?.target) toggleOnScreen(context.target)
            console.error('토글 실패:', error)
            toast.error('요청 처리에 실패했습니다.')
        },
        onSettled: () => refetchSavedFoods(queryClient, user?._id)
    })
}

export default useToggleSaveFood
