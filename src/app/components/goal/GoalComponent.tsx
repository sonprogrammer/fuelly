'use client'

import { Pencil, Target } from "lucide-react"
import { useState } from "react"
import { EditType, GoalProps } from "@/app/components/goal/types"
import {  goalMap } from "@/app/components/goal/goalEditItems"
import { GoalEditModal } from "@/app/components/goal/goal-edit-modal"



export function GoalComponent({ goal, weight, activity, height }: GoalProps) {
    const [edit, setEdit] = useState<EditType | null>(null)

    const goalName = goal ? goalMap[goal] : "목표 설정 필요"


    return (
        <>
            <button
                type="button"
                onClick={() => setEdit('goal')}
                aria-label={`현재 목표 ${goalName}, 목표 수정`}
                className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-card px-4 text-sm font-semibold shadow-card transition hover:bg-muted"
            >
                <Target className="size-4 text-primary-text" />
                {goalName}
                <Pencil className="size-3.5 text-muted-foreground" />
            </button>

            {edit && (
                <div
                    onClick={() => setEdit(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                >
                    <div onClick={(e) => e.stopPropagation()}>
                        <GoalEditModal
                            recentGoal={goal}
                            recentHeight={height}
                            recentWeight={weight}
                            recentActivity={activity}
                            onClose={() => setEdit(null)}
                        />
                    </div>
                </div>
            )}
        </>
    )
}