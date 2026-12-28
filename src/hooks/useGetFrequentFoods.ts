import { axiosInstance } from "@/lib/axios"
import { frequentFoodsResSchema } from "@/schemas/food/frequentFoodsRes"
import { useUser } from "@/hooks/useUser"
import { useQuery } from "@tanstack/react-query"
import z from "zod"


export type FrequentFood = z.infer<typeof frequentFoodsResSchema>['frequentFoods'][number]


const getFrequentFoods = async(signal: AbortSignal) => {
    const res = await axiosInstance.get<unknown>('/frequent-foods',{ signal})
    const data = frequentFoodsResSchema.parse(res.data)
    return data.frequentFoods
}

export function useGetFrequentFoods(){
    const user = useUser()
    return useQuery({
        queryKey: ['frequent-foods', user?._id],
        queryFn: ({signal})=> getFrequentFoods(signal),
        enabled: !!user?._id,
        staleTime: 1_000 * 60 * 30,
        gcTime: 1_000 * 60 * 60
    })
}