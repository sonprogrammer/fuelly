import { axiosInstance } from '@/lib/axios'
import { BarcodeFoodRes, barcodeFoodResSchema, MyBarcodeFoodReq } from '@/schemas/food/barcodeFood'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const getBarcodeFood = async (code: string, signal: AbortSignal) => {
    const res = await axiosInstance.get<unknown>('/barcode-food', { params: { code }, signal })
    return barcodeFoodResSchema.parse(res.data)
}

export function useGetBarcodeFood(code: string | null) {
    return useQuery({
        queryKey: ['barcodeFood', code],
        queryFn: ({ signal }) => getBarcodeFood(code!, signal),
        enabled: code !== null,
        staleTime: Infinity,
        retry: false
    })
}

// 자료에 없는 제품에 직접 적은 값을 기억한다. 기억하지 못해도 음식 추가에는 영향이 없다.
export function useRememberBarcodeFood() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (food: MyBarcodeFoodReq) => axiosInstance.put('/barcode-food', food),
        onSuccess: (_, { code, ...mine }) => {
            queryClient.setQueryData<BarcodeFoodRes>(['barcodeFood', code], { food: null, name: null, mine })
        },
        onError: (err) => console.error('바코드 음식 저장 실패', err)
    })
}
