import { useMutation, useQueryClient } from '@tanstack/react-query'
import { axiosInstance } from '@/lib/axios'
import { updateUserInfoResSchema } from '@/schemas/user/userInfo/updatedUserInfoRes'


interface UpdateData {
    weight?: number
    height?: number
    goal?: 'bulk' | 'diet' | 'maintain'
    activity?: 'sedentary' | 'light' | 'moderate' | 'active'
    birthDate?: string
}

const updateUserInfo = async (update: UpdateData) => {
    const res = await axiosInstance.patch<unknown>('/updated-userinfo', update)
    return updateUserInfoResSchema.parse(res.data)
}

const useUpdatedUserInfo = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: updateUserInfo,
        onSuccess: (res) => {
            queryClient.setQueryData(['user'], res.userUpdated)
        }
    })
}

export default useUpdatedUserInfo