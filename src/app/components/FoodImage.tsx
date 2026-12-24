'use client'

import Image from 'next/image'
import { useFoodImages } from '@/hooks/useFoodImages'
import { getFoodImage } from '@/lib/food-image'
import { cn } from '@/lib/utils'

interface Props {
    name: string
    className?: string
}

// 사용자가 고른 그림이 있으면 그 그림을, 없으면 이름에 맞는 그림을 보여 준다
export function FoodImage({ name, className }: Props) {
    const { data: images } = useFoodImages()

    return <PlainFoodImage name={name} picked={images?.[name.trim()]} className={className} />
}

// 로그인하지 않아도 보는 화면에서 쓴다. 이름에 맞는 그림만 보여 준다.
export function PlainFoodImage({ name, picked, className }: Props & { picked?: string }) {
    const { image, color } = getFoodImage(name, picked)

    return (
        <span className={cn('grid aspect-square w-14 shrink-0 place-items-center rounded-[18px]', color, className)}>
            <Image src={`/food/${image}.webp`} alt="" width={96} height={96} unoptimized className="size-[70%]" />
        </span>
    )
}
