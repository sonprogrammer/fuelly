'use client'

import { SettingContent } from '@/app/components/Ai-setting/setting-content'
import { AiPreference } from '@/types/ai'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

type SettingStep =
  | 'menu'
  | 'allergies'
  | 'dislikedFoods'
  | 'preferredFoods'
  | 'customRequest'

interface MyAiSettingModalProps {
  onClose: () => void
  initialPreference: AiPreference
}

const settingItems = [
  {
    key: 'allergies',
    label: '알레르기',
    description: '피해야 하는 음식이나 재료를 등록해요.',
    image: '/icons/allergy.svg',
    tileClassName: 'bg-food-peach'
  },
  {
    key: 'dislikedFoods',
    label: '먹지 않는 음식',
    description: '선호하지 않거나 피하고 싶은 음식을 등록해요.',
    image: '/icons/not-eat.svg',
    tileClassName: 'bg-food-pink'
  },
  {
    key: 'preferredFoods',
    label: '선호 음식',
    description: 'AI가 추천할 때 우선 참고할 취향이에요.',
    image: '/food/face_savoring_food.png',
    tileClassName: 'bg-food-lemon'
  },
  {
    key: 'customRequest',
    label: '추가 요청사항',
    description: 'AI에게 따로 알려주고 싶은 내용을 작성해요.',
    image: '/food/memo.png',
    tileClassName: 'bg-food-sky'
  }
] as const

export function MyAiSettingModal({ onClose, initialPreference }: MyAiSettingModalProps) {
  const [step, setStep] = useState<SettingStep>('menu')

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] overflow-hidden rounded-card bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2 px-5 pt-5">
          <div className="flex items-center gap-2">
            {step !== 'menu' && (
              <button
                type="button"
                onClick={() => setStep('menu')}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <ChevronLeft className="size-6" />
              </button>
            )}
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                {step === 'menu' ? 'AI 맞춤 설정' : getStepTitle(step)}
              </h2>
              {step === 'menu' && (
                <p className="text-sm text-muted-foreground">
                  AI가 음식 추천 시 참고할 정보를 관리해요.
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

        <div className="p-5">
          {step === 'menu' && (
            <div className="space-y-2">
              {settingItems.map((item) => {
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setStep(item.key)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-[22px] bg-background p-3 pr-4 text-left transition hover:bg-muted"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`grid size-12 shrink-0 place-items-center rounded-2xl ${item.tileClassName}`}>
                        <Image src={item.image} alt="" width={72} height={72} className="size-8" />
                      </div>

                      <div>
                        <p className="font-bold">
                          {item.label}
                        </p>
                        <p className="text-sm leading-snug text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
                  </button>
                )
              })}
            </div>
          )}

          {step !== 'menu' && (
            <SettingContent step={step} initialPreference={initialPreference} onClose={onClose}/>
          )}
        </div>
      </div>
    </div>
  )
}


function getStepTitle(step: SettingStep) {
  if (step === 'allergies') return '알레르기'
  if (step === 'dislikedFoods') return '먹지 않는 음식'
  if (step === 'preferredFoods') return '선호 음식'
  if (step === 'customRequest') return '추가 요청사항'
  return 'AI 맞춤 설정'
}