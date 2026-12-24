import useMutationOnce from '@/hooks/useMutationOnce'
import { useMutationState, useQueryClient } from '@tanstack/react-query';
import { axiosInstance} from '@/lib/axios'
import { isSameFood } from '@/lib/is-same-food'
import { HEART_KEY, refetchSavedFoods } from '@/lib/refetch-saved-foods'
import {CreateFoodFromAi} from '@/types/ai'
import type { SavedFood } from '@/types/food'
import { useUserStore } from '@/store/userStore';
import { toast } from 'react-hot-toast'

const postAiFood = async(food: CreateFoodFromAi) => {
    const res = await axiosInstance.post<{ savedFood: SavedFood }>('/save-ai-food',{food})
    return res.data.savedFood
}


const usePostAiFood = () =>{
    const queryClient = useQueryClient()
    const user = useUserStore(state => state.user)
    const savedFoodsKey = ['savedFoods', user?._id]

    const mutation = useMutationOnce({
        mutationKey: [HEART_KEY, 'saveAiFood'],
        mutationFn: postAiFood,
        onMutate: () => queryClient.cancelQueries({ queryKey: savedFoodsKey }),
        onSuccess: (savedFood) => {
            queryClient.setQueryData<SavedFood[]>(savedFoodsKey, savedFoods => savedFoods && [...savedFoods, savedFood])
        },
        onError: (error) => {
            console.error('AI 음식 저장 실패:', error)
            toast.error('즐겨찾기에 저장하지 못했어요')
        },
        onSettled: () => refetchSavedFoods(queryClient, user?._id)
    })

    // 음식 id는 서버가 만들기 때문에 목록에 미리 넣지 않고, 저장 중인 음식을 저장된 것처럼 보여 준다
    const savingFoods = useMutationState({
        filters: { mutationKey: [HEART_KEY, 'saveAiFood'], status: 'pending' },
        select: ({ state }) => state.variables as CreateFoodFromAi
    })
    const isSavingFood = (food: CreateFoodFromAi) => savingFoods.some(savingFood => isSameFood(savingFood, food))

    const mutate: typeof mutation.mutate = (food, callbacks) => {
        // 같은 음식의 하트를 끄는 중에 다시 누른 것은 무시한다
        const isRemoving = queryClient.getMutationCache()
            .findAll({ mutationKey: [HEART_KEY, 'toggle'], status: 'pending' })
            .some(({ state }) => {
                const target = (state.context as { target?: SavedFood } | undefined)?.target
                return target && isSameFood(target.food, food)
            })

        if (!isRemoving) mutation.mutate(food, callbacks)
    }

    return { ...mutation, mutate, isSavingFood }
}

export default usePostAiFood
