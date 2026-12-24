'use client'

import Image from "next/image"
import { useState } from "react"
import { toast } from "react-hot-toast"
import useUpdatedUserInfo from "@/hooks/useUpdateUserInfo"
import { ActivityLevel, GoalLabel } from "@/types/goal"
import { ACTIVITIES, GOALS } from "@/config/survey-goals"
import { SubmitBtn } from "@/app/components/submit-button"
import { SelectCard } from "@/app/components/survey/SelectCard"
import { goalMap } from "@/app/components/goal/goalEditItems"

interface ModalProps {
    type: 'height' | 'weight' | 'goal' | 'activity' | null
    onClose: () => void
    recentGoal?: string
    recentHeight?: number
    recentWeight?: number
    recentAtivity?: string
}


export default function GoalModalComponent({ type, onClose, recentGoal, recentWeight, recentAtivity, recentHeight }: ModalProps) {
    const [weight, setWeight] = useState(String(recentWeight ?? ""))
    const [height, setHeight] = useState(String(recentHeight ?? ""))
    const [updatedGoal, setUpdatedGoal] = useState<GoalLabel | null>((recentGoal as GoalLabel) ?? null)
    const [activity, setActivity] = useState<ActivityLevel | null>((recentAtivity as ActivityLevel) ?? null)
    const { mutate: updateMutate, isPending } = useUpdatedUserInfo()
    
    
    const isDisabled = isPending ||
        (type === 'goal' && (!updatedGoal || updatedGoal === recentGoal)) ||
        (type === 'height' && (!height || Number(height) === recentHeight)) ||
        (type === 'weight' && (!weight || Number(weight) === recentWeight)) ||
        (type === 'activity' && (!activity || activity === recentAtivity))

    const handleSubmitClick = () => {
        if (type === 'goal' && updatedGoal) {
            updateMutate({ goal: updatedGoal }, {
                onSuccess: () => {
                    toast.success('목표가 수정되었습니다!')
                    onClose()
                }
            })
            return
        }

        if (type === 'height' && height) {
            updateMutate({ height: Number(height) }, {
                onSuccess: () => {
                    toast.success('키가 수정되었습니다!')
                    onClose()
                }
            })
        }

        if (type === 'weight' && weight) {
            updateMutate({ weight: Number(weight) }, {
                onSuccess: () => {
                    toast.success('체중이 수정되었습니다!')
                    onClose()
                }
            })
            return
        }

        if (type === 'activity' && activity) {
            updateMutate({ activity }, {
                onSuccess: () => {
                    toast.success('활동량이 수정되었습니다!')
                    onClose()
                }
            })
        }
    }


    return (
        <>

            {type === 'goal' && (
                <section className="flex flex-col gap-2">
                    {GOALS.map((item) => {
                        const selected = updatedGoal === item.label

                        return (
                            <SelectCard
                                key={item.label}
                                selected={selected}
                                title={goalMap[item.label]}
                                description={item.description}
                                image={item.image}
                                tileClassName={item.tileClassName}
                                onClick={() => setUpdatedGoal(item.label)}
                                className={selected ? 'shadow-none' : 'bg-background shadow-none'}
                            />
                        )
                    })}
                </section>
            )}

            {type === 'height' && (
                <section>
                    <div className="mx-auto mb-4 grid size-20 place-items-center rounded-[24px] bg-food-lemon">
                        <Image src="/food/straight_ruler.webp" alt="" width={112} height={112} unoptimized className="size-14" />
                    </div>
                    <label className="flex items-baseline justify-center gap-1.5 rounded-card border-[3px] border-transparent bg-background px-5 py-3 transition-colors focus-within:border-ring">
                        <input
                            type="number"
                            inputMode="decimal"
                            aria-label="키"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            className="w-36 min-w-0 bg-transparent text-right text-[56px] font-extrabold leading-tight tracking-tight outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            autoFocus
                        />
                        <span className="w-20 text-2xl font-bold text-muted-foreground">cm</span>
                    </label>
                </section>
            )}

            {type === 'weight' && (
                <section>
                    <div className="mx-auto mb-4 grid size-20 place-items-center rounded-[24px] bg-food-sky">
                        <Image src="/icons/scale.svg" alt="" width={112} height={112} className="size-14" />
                    </div>
                    <label className="flex items-baseline justify-center gap-1.5 rounded-card border-[3px] border-transparent bg-background px-5 py-3 transition-colors focus-within:border-ring">
                        <input
                            type="number"
                            inputMode="decimal"
                            aria-label="체중"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className="w-36 min-w-0 bg-transparent text-right text-[56px] font-extrabold leading-tight tracking-tight outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            autoFocus
                        />
                        <span className="w-20 text-2xl font-bold text-muted-foreground">kg</span>
                    </label>
                </section>
            )}

            {type === 'activity' && (
                <section className="flex flex-col gap-2">
                    {ACTIVITIES.map((item) => {
                        const selected = activity === item.label

                        return (
                            <SelectCard
                                key={item.label}
                                selected={selected}
                                title={item.title}
                                description={item.description}
                                image={item.image}
                                tileClassName={item.tileClassName}
                                onClick={() => setActivity(item.label)}
                                className={selected ? 'shadow-none' : 'bg-background shadow-none'}
                            />
                        )
                    })}
                </section>
            )}

            <SubmitBtn 
                submit={handleSubmitClick}
                isDisabled={isDisabled}
                isPending={isPending}
            />
        </>
    )

}