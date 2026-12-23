import { getPushStatus, turnOffPush, turnOnPush } from '@/lib/push/client'
import { useUserStore } from '@/store/userStore'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

const usePushReminder = () => {
    const queryClient = useQueryClient()
    const user = useUserStore(state => state.user)
    const queryKey = ['pushStatus', user?._id]

    const { data: status } = useQuery({
        queryKey,
        queryFn: getPushStatus,
        enabled: !!user?._id
    })

    const { mutate: toggle, isPending } = useMutation({
        mutationFn: () => status === 'on' ? turnOffPush() : turnOnPush(),
        onSuccess: (nextStatus) => {
            queryClient.setQueryData(queryKey, nextStatus)
            if (nextStatus === 'on') toast.success('저녁 알림을 켰어요')
        },
        onError: () => {
            toast.error('알림을 바꾸지 못했어요. 잠시 후 다시 시도해주세요.')
        }
    })

    return { status, toggle, isPending }
}

export default usePushReminder
