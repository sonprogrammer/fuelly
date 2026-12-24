'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { EditModalProps, EditType } from '@/app/components/goal/types'
import { activityMap, goalMap } from '@/app/components/goal/goalEditItems'
import GoalModalComponent from '@/app/components/goal/GoalModalComponent'
import { ACTIVITIES, GOALS } from '@/config/survey-goals'



export function GoalEditModal({ onClose, recentGoal, recentHeight, recentWeight, recentActivity }: EditModalProps) {
    const [editStep, setEditStep] = useState<EditType | null>(null)

    const items = [
        {
            key: 'goal',
            label: '목표',
            value: recentGoal ? goalMap[recentGoal] : '설정 필요',
            image: `/food/${GOALS.find(({ label }) => label === recentGoal)?.image ?? 'bullseye'}.webp`,
            tileClassName: 'bg-food-mint'
        },
        {
            key: 'height',
            label: '키',
            value: recentHeight ? `${recentHeight}cm` : '설정 필요',
            image: '/food/straight_ruler.webp',
            tileClassName: 'bg-food-lemon'
        },
        {
            key: 'weight',
            label: '체중',
            value: recentWeight ? `${recentWeight}kg` : '설정 필요',
            image: '/icons/scale.svg',
            tileClassName: 'bg-food-sky'
        },
        {
            key: 'activity',
            label: '활동량',
            value: recentActivity ? activityMap[recentActivity] : '설정 필요',
            image: `/food/${ACTIVITIES.find(({ label }) => label === recentActivity)?.image ?? 'running_shoe'}.webp`,
            tileClassName: 'bg-food-peach'
        }
    ] as const

    const title = items.find(i => i.key === editStep)?.label

    return (
        <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="w-[calc(100vw-2rem)] max-w-[400px] overflow-hidden rounded-sheet bg-card shadow-2xl"
        >
            <div className="flex items-center justify-between gap-2 pl-5 pr-3 pt-4">
                {editStep ? (
                    <button
                        type="button"
                        onClick={() => setEditStep(null)}
                        className="-ml-1 flex min-h-11 cursor-pointer items-center gap-1 rounded-full bg-muted pl-2.5 pr-4 text-sm font-semibold transition-colors hover:bg-border"
                    >
                        <ChevronLeft aria-hidden="true" className="size-5" />
                        내 정보로 돌아가기
                    </button>
                ) : (
                    <h2 className="text-xl font-bold tracking-tight">내 정보 수정</h2>
                )}

                <button
                    type="button"
                    aria-label="닫기"
                    onClick={onClose}
                    className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                    <X aria-hidden="true" className="size-6" />
                </button>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={editStep ?? null}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.15 }}
                    className="max-h-[calc(100dvh-7rem)] overflow-y-auto p-5 pt-3"
                >
                    {editStep && <h2 className="mb-4 text-2xl font-bold tracking-tight">{title} 수정</h2>}
                    {!editStep ? (
                        <div className="space-y-2">
                            {items.map((item) => {
                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        onClick={() => setEditStep(item.key)}
                                        className="flex w-full cursor-pointer items-center justify-between rounded-[22px] bg-background p-3 pr-4 text-left transition hover:bg-muted"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`grid size-14 place-items-center rounded-[18px] ${item.tileClassName}`}>
                                                <Image src={item.image} alt="" width={96} height={96} unoptimized className="size-10" />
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

