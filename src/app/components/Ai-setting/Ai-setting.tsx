'use client'


import { MyAiSettingModal } from '@/app/components/Ai-setting/Ai-setting-modal'
import { AiSettingResetBtn } from '@/app/components/Ai-setting/Ai-setting-reset'
import { useGetAiPreference } from '@/hooks/useGetAiPreference'
import { Button } from '@/components/ui/button'
import { Loader2, RefreshCw } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export function MyAiSetting() {
    const [open, setOpen] = useState(false)

    const { data, isPending: isAIPreferencePending, refetch, isFetching, isError } = useGetAiPreference()

    const aiPreference = data?.aiPreference
    const hasAiPreference = Boolean(aiPreference?.allergies.length ||
        aiPreference?.dislikedFoods.length ||
        aiPreference?.preferredFoods.length ||
        aiPreference?.customRequest.trim())


    return (
        <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
            <div className="flex items-center gap-3">
                <Image
                    src="/fuelly-expert.webp"
                    width={96}
                    height={96}
                    alt=""
                    className="size-16 shrink-0 object-contain"
                />
                <div className="min-w-0">
                    <h2 className="text-[17px] font-bold leading-snug">
                        내 AI 영양관리자에게 알려주세요
                    </h2>
                    <p className="text-sm text-muted-foreground">메뉴를 추천할 때 참고할게요</p>
                </div>
            </div>

            {
                isAIPreferencePending ? (
                    <div className="my-3 animate-pulse">
                        {[1, 2, 3].map(item => (
                            <div
                                key={item}
                                className="flex items-center gap-3.5 py-2.5"
                            >
                                <div className="size-12 rounded-2xl bg-muted" />
                                <div className="space-y-2">
                                    <div className="h-3.5 w-20 rounded-full bg-muted" />
                                    <div className="h-4 w-28 rounded-full bg-muted" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : isError ? (
                    <div className="my-4 rounded-control bg-destructive/10 p-4">
                        <p className="font-bold text-destructive">
                            AI 맞춤 설정을 불러오지 못했습니다.
                        </p>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                            잠시 후 다시 시도해주세요.
                        </p>

                        <button
                            type="button"
                            onClick={() => refetch()}
                            disabled={isFetching}
                            className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold disabled:cursor-not-allowed disabled:text-muted-foreground"
                        >
                            {isFetching ? (
                                <Loader2 className="size-4 animate-spin" />
                            ) : (
                                <RefreshCw className="size-4" />
                            )}
                            {isFetching ? '다시 불러오는 중...' : '다시 시도'}
                        </button>
                    </div>
                ) : (
                    <ul className="my-3">
                        <li className="flex items-center gap-3.5 py-2.5">
                            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-food-peach">
                                <Image src="/icons/allergy.svg" alt="" width={72} height={72} className="size-8" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm text-muted-foreground">알레르기</p>
                                <p className="truncate font-bold">
                                    {aiPreference?.allergies?.length
                                        ? aiPreference.allergies.join(' · ')
                                        : '없음'}
                                </p>
                            </div>
                        </li>
                        <li className="flex items-center gap-3.5 py-2.5">
                            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-food-pink">
                                <Image src="/icons/not-eat.svg" alt="" width={72} height={72} className="size-8" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm text-muted-foreground">먹지 않는 음식</p>
                                <p className="truncate font-bold">
                                    {aiPreference?.dislikedFoods?.length
                                        ? aiPreference.dislikedFoods.join(' · ')
                                        : '없음'}
                                </p>
                            </div>
                        </li>
                        <li className="flex items-center gap-3.5 py-2.5">
                            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-food-lemon">
                                <Image src="/food/face_savoring_food.webp" alt="" width={72} height={72} unoptimized className="size-8" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm text-muted-foreground">선호 음식</p>
                                <p className="truncate font-bold">
                                    {aiPreference?.preferredFoods?.length
                                        ? aiPreference.preferredFoods.join(' · ')
                                        : '없음'}
                                </p>
                            </div>
                        </li>
                    </ul>
                )
            }

            <Button
                type="button"
                variant="secondary"
                onClick={() => setOpen(true)}
                className="w-full"
            >
                AI 맞춤 설정 관리
            </Button>
            <AiSettingResetBtn disabled={!hasAiPreference} />

            <p className="mt-1 text-center text-xs text-muted-foreground">
                AI 추천은 입력한 정보를 기반으로 제공되는 참고용 정보입니다.
            </p>

            {
                open && aiPreference && (
                    <MyAiSettingModal onClose={() => setOpen(false)} initialPreference={aiPreference} />
                )
            }
        </section >
    )
}