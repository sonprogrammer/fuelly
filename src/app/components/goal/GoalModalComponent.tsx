'use client'

import { Check} from "lucide-react"
import { useState } from "react"
import { toast } from "react-hot-toast"
import useUpdatedUserInfo from "@/hooks/useUpdateUserInfo"
import { ActivityLevel, GoalLabel } from "@/types/goal"
import { ACTIVITIES, GOALS } from "@/config/survey-goals"
import { SubmitBtn } from "@/app/components/submit-button"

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
                    {GOALS.map((goal) => {
                        const selected = updatedGoal === goal.label

                        return (
                            <button
                                key={goal.label}
                                type="button"
                                onClick={() => setUpdatedGoal(goal.label)}
                                className={`w-full cursor-pointer rounded-[22px] border-[3px] px-4 py-3 text-left transition ${selected ? 'border-primary bg-secondary' : 'border-transparent bg-background hover:bg-muted'}`}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className={`font-bold ${selected ? 'text-primary-text' : 'text-foreground'}`}>
                                            {goal.label === 'bulk' && '근육 증가'}
                                            {goal.label === 'diet' && '체지방 감소'}
                                            {goal.label === 'maintain' && '유지'}
                                        </p>
                                        <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{goal.description}</p>
                                    </div>

                                    <div className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${selected ? 'border-primary bg-primary' : 'border-input'}`}>
                                        {selected && <Check className="size-4 text-primary-foreground" strokeWidth={3} />}
                                    </div>
                                </div>
                            </button>
                        )
                    })}
                </section>
            )}

            {type === 'height' && (
                <section className="py-5">
                    <div className="flex items-end justify-center gap-2">
                        <input
                            type="number"
                            inputMode="decimal"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            className="w-40 border-b-4 border-border bg-transparent pb-1 text-center text-[56px] font-extrabold leading-tight tracking-tight outline-none focus:border-primary"
                            autoFocus
                        />
                        <span className="mb-4 text-xl font-bold text-muted-foreground">cm</span>
                    </div>
                </section>
            )}

            {type === 'weight' && (
                <section className="py-5">
                    <div className="flex items-end justify-center gap-2">
                        <input
                            type="number"
                            inputMode="decimal"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className="w-40 border-b-4 border-border bg-transparent pb-1 text-center text-[56px] font-extrabold leading-tight tracking-tight outline-none focus:border-primary"
                            autoFocus
                        />
                        <span className="mb-4 text-xl font-bold text-muted-foreground">kg</span>
                    </div>
                </section>
            )}

            {type === 'activity' && (
                <section className="flex flex-col gap-2">
                    {ACTIVITIES.map((item) => {
                        const selected = activity === item.label

                        return (
                            <button
                                key={item.label}
                                type="button"
                                onClick={() => setActivity(item.label)}
                                className={`w-full cursor-pointer rounded-[22px] border-[3px] px-4 py-3 text-left transition ${selected ? 'border-primary bg-secondary' : 'border-transparent bg-background hover:bg-muted'}`}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className={`font-bold ${selected ? 'text-primary-text' : 'text-foreground'}`}>{item.title}</p>
                                        <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{item.description}</p>
                                    </div>

                                    <div className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${selected ? 'border-primary bg-primary' : 'border-input'}`}>
                                        {selected && <Check className="size-4 text-primary-foreground" strokeWidth={3} />}
                                    </div>
                                </div>
                            </button>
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