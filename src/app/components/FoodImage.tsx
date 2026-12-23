import Image from 'next/image'
import { getFoodImage } from '@/lib/food-image'
import { cn } from '@/lib/utils'

export function FoodImage({ name, className }: { name: string; className?: string }) {
    const { image, color } = getFoodImage(name)

    return (
        <span className={cn('grid aspect-square w-14 shrink-0 place-items-center rounded-[18px]', color, className)}>
            <Image src={`/food/${image}.png`} alt="" width={96} height={96} className="size-[70%]" />
        </span>
    )
}
