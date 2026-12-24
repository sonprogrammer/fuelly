import { axiosInstance } from '@/lib/axios'
import { FoodImageReq, foodImagesResSchema } from '@/schemas/food/foodImage'
import { useUserStore } from '@/store/userStore'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

type FoodImages = Record<string, string> // 음식 이름: 고른 그림

const getFoodImages = async (signal: AbortSignal): Promise<FoodImages> => {
    const res = await axiosInstance.get<unknown>('/food-image', { signal })
    return Object.fromEntries(foodImagesResSchema.parse(res.data).images.map(({ name, image }) => [name, image]))
}

export function useFoodImages() {
    const user = useUserStore(state => state.user)
    return useQuery({
        queryKey: ['foodImages', user?._id],
        queryFn: ({ signal }) => getFoodImages(signal),
        enabled: !!user?._id,
        staleTime: Infinity
    })
}

export function useChangeFoodImage() {
    const queryClient = useQueryClient()
    const user = useUserStore(state => state.user)
    const queryKey = ['foodImages', user?._id]

    return useMutation({
        mutationFn: (req: FoodImageReq) => axiosInstance.put('/food-image', req),
        // 고르자마자 바뀐 그림을 보여 주고, 실패하면 되돌린다
        onMutate: async ({ name, image }) => {
            await queryClient.cancelQueries({ queryKey })
            const previous = queryClient.getQueryData<FoodImages>(queryKey)
            const next = { ...previous }
            if (image) next[name] = image
            else delete next[name]
            queryClient.setQueryData(queryKey, next)
            return { previous }
        },
        onError: (err, _, context) => {
            console.error('그림 바꾸기 실패', err)
            queryClient.setQueryData(queryKey, context?.previous)
            toast.error('그림을 바꾸지 못했어요. 잠시 후 다시 시도해주세요.')
        },
        onSettled: () => queryClient.invalidateQueries({ queryKey })
    })
}
