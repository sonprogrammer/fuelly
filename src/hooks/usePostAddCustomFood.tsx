import useMutationOnce from '@/hooks/useMutationOnce'
import { useQueryClient } from '@tanstack/react-query'
import { axiosInstance } from '@/lib/axios'
import {  FoodInfo } from '@/types/food'
import { isAxiosError } from 'axios'
import { toast } from 'react-hot-toast'
import { useUserStore } from '@/store/userStore'

const postCustomFood = async (data: FoodInfo)=> {
    const res = await axiosInstance.post('/add-nomalFood', data)
    return res.data
}


const usePostAddCustomFood = () => {
    const queryClient = useQueryClient()
    const user = useUserStore(state => state.user)
    return useMutationOnce({
        mutationKey: ['addCustomFood'],
        mutationFn: postCustomFood,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['nomalFoods', user?._id]})
        },
        onError: (err) => {
            if (isAxiosError(err) && err.response?.status === 409) {
                toast.error(err.response.data.message)
                return
            }
            console.error('err', err)
            toast.error('내 음식에 저장하지 못했어요. 잠시 후 다시 시도해주세요.')
        }
    })
}

export default usePostAddCustomFood