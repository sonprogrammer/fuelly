import { axiosInstance } from '@/lib/axios'
import { barcodeFoodResSchema } from '@/schemas/food/barcodeFood'
import { useQuery } from '@tanstack/react-query'

const getBarcodeFood = async (code: string, signal: AbortSignal) => {
    const res = await axiosInstance.get<unknown>('/barcode-food', { params: { code }, signal })
    return barcodeFoodResSchema.parse(res.data).food
}

// 찾은 제품은 food, 자료에 없으면 null
export function useGetBarcodeFood(code: string | null) {
    return useQuery({
        queryKey: ['barcodeFood', code],
        queryFn: ({ signal }) => getBarcodeFood(code!, signal),
        enabled: code !== null,
        staleTime: Infinity,
        retry: false
    })
}
