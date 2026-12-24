'use client'

import { FoodImage } from '@/app/components/FoodImage'
import { useChangeFoodImage, useFoodImages } from '@/hooks/useFoodImages'
import { FOOD_IMAGE_OPTIONS, getFoodImage } from '@/lib/food-image'
import { cn } from '@/lib/utils'
import { Pencil, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-hot-toast'

interface Props {
    name: string
    className?: string
    showBadge?: boolean // 누를 수 있다는 연필 표시
}

// 누르면 다른 그림으로 바꿀 수 있는 음식 그림
export function EditableFoodImage({ name, className, showBadge }: Props) {
    const [open, setOpen] = useState(false)

    const handleClick = () => {
        if (!name.trim()) {
            toast.error('음식 이름을 먼저 입력해주세요')
            return
        }
        setOpen(true)
    }

    return (
        <>
            <button
                type="button"
                aria-label={`${name || '음식'} 그림 바꾸기`}
                onClick={handleClick}
                className="relative shrink-0 cursor-pointer rounded-[18px] transition active:scale-95"
            >
                <FoodImage name={name} className={className} />
                {showBadge && (
                    <span className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full border-2 border-card bg-foreground text-card">
                        <Pencil aria-hidden="true" className="size-3.5" />
                    </span>
                )}
            </button>
            {open && <FoodImagePicker name={name.trim()} onClose={() => setOpen(false)} />}
        </>
    )
}

function FoodImagePicker({ name, onClose }: { name: string, onClose: () => void }) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const { data: images } = useFoodImages()
    const { mutate: changeImage } = useChangeFoodImage()

    const picked = images?.[name]
    const current = getFoodImage(name, picked).image

    useEffect(() => {
        const dialog = dialogRef.current!
        dialog.showModal()
        return () => dialog.close()
    }, [])

    const handlePick = (image: string | null) => {
        changeImage({ name, image })
        onClose()
    }

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="food-image-title"
            data-vaul-no-drag
            onCancel={(e) => {
                e.preventDefault()
                onClose()
            }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-x-0 bottom-0 top-auto m-0 mx-auto w-full max-w-[480px] rounded-t-sheet bg-card p-0 text-foreground backdrop:bg-black/50 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:rounded-sheet"
        >
            <div className="flex max-h-[80dvh] flex-col px-5 pt-4">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h2 id="food-image-title" className="text-xl font-bold tracking-tight">어떤 그림이 어울려요?</h2>
                        <p className="mt-0.5 text-sm text-muted-foreground">이름이 ‘{name}’인 음식에 모두 쓰여요</p>
                    </div>
                    <button
                        type="button"
                        aria-label="닫기"
                        onClick={onClose}
                        className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X aria-hidden="true" className="size-6" />
                    </button>
                </div>

                <div className="-mx-5 mt-3 grid min-h-0 grid-cols-5 gap-2 overflow-y-auto px-5 pb-[calc(24px+env(safe-area-inset-bottom))] pt-1">
                    {picked && (
                        <button
                            type="button"
                            onClick={() => handlePick(null)}
                            className="col-span-full mb-1 min-h-11 rounded-control bg-muted text-sm font-semibold transition-colors hover:bg-border"
                        >
                            기본 그림으로 되돌리기
                        </button>
                    )}
                    {FOOD_IMAGE_OPTIONS.map(({ image, color, label }) => (
                        <button
                            key={image}
                            type="button"
                            aria-label={label}
                            aria-pressed={image === current}
                            onClick={() => handlePick(image)}
                            className={cn(
                                'grid aspect-square place-items-center rounded-[18px] transition active:scale-95',
                                color,
                                image === current && 'ring-3 ring-primary-text ring-offset-2 ring-offset-card'
                            )}
                        >
                            <Image src={`/food/${image}.webp`} alt="" width={96} height={96} unoptimized className="size-[70%]" />
                        </button>
                    ))}
                </div>
            </div>
        </dialog>
    )
}
