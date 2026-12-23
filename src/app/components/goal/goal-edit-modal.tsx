'use client'

import { ChevronLeft, ChevronRight, Dumbbell, Ruler, Scale, Target, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { EditModalProps, EditType } from '@/app/components/goal/types'
import { activityMap, goalMap } from '@/app/components/goal/goalEditItems'
import GoalModalComponent from '@/app/components/goal/GoalModalComponent'



export function GoalEditModal({ onClose, recentGoal, recentHeight, recentWeight, recentActivity }: EditModalProps) {
    const [editStep, setEditStep] = useState<EditType | null>(null)

    const items = [
        {
            key: 'goal',
            label: '목표',
            value: recentGoal ? goalMap[recentGoal] : '설정 필요',
            icon: Target
        },
        {
            key: 'height',
            label: '키',
            value: recentHeight ? `${recentHeight}cm` : '설정 필요',
            icon: Ruler
        },
        {
            key: 'weight',
            label: '체중',
            value: recentWeight ? `${recentWeight}kg` : '설정 필요',
            icon: Scale
        },
        {
            key: 'activity',
            label: '활동량',
            value: recentActivity ? activityMap[recentActivity] : '설정 필요',
            icon: Dumbbell
        }
    ] as const

    const title = items.find(i => i.key === editStep)?.label

    return (
        <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="w-[calc(100vw-2rem)] max-w-[400px] overflow-hidden rounded-card bg-card shadow-2xl"
        >
            <div className="flex items-center justify-between gap-2 px-5 pt-5">
                <div className="flex items-center gap-2">
                    {editStep && (
                        <button
                            type="button"
                            onClick={() => setEditStep(null)}
                            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                        >
                            <ChevronLeft className="size-6" />
                        </button>
                    )}
                    <div>
                        <h2 className="text-xl font-bold tracking-tight">
                            {!editStep ? '내 정보 수정' : `${title} 수정`}
                        </h2>
                        {editStep === null && (
                            <p className="text-sm text-muted-foreground">
                                수정할 항목을 선택해주세요.
                            </p>
                        )}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                    <X className="size-6" />
                </button>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={editStep ?? null}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.15 }}
                    className="p-5"
                >
                    {!editStep ? (
                        <div className="space-y-2">
                            {items.map((item) => {
                                const Icon = item.icon

                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        onClick={() => setEditStep(item.key)}
                                        className="flex w-full cursor-pointer items-center justify-between rounded-[22px] bg-background p-3 pr-4 text-left transition hover:bg-muted"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="grid size-12 place-items-center rounded-2xl bg-secondary">
                                                <Icon className="h-5 w-5 text-primary-text" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">{item.label}</p>
                                                <p className="font-bold">
                                                    {item.value}
                                                </p>
                                            </div>
                                        </div>
                                        <ChevronRight className="size-5 text-muted-foreground" />
                                    </button>
                                )
                            })}
                        </div>
                    ) : (
                        <GoalModalComponent
                            type={editStep}
                            recentGoal={recentGoal}
                            recentHeight={recentHeight}
                            recentWeight={recentWeight}
                            recentAtivity={recentActivity}
                            onClose={() => setEditStep(null)}
                        />
                    )}
                </motion.div>
            </AnimatePresence>
        </motion.div>
    )
}

