"use client";

import { EditableFoodImage } from "@/app/components/EditableFoodImage"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useState } from 'react'
import { FoodInfo } from '@/types/food'
import { toast } from 'react-hot-toast'
import { useAiFoodInfo } from "@/hooks/usePostAiFoodInfo";
import { AddDailyMealReq } from "@/types/dailyMeal";
import { createFoodRequestSchema } from "@/schemas/food/addNomalfood";
import { FoodInfoRes } from "@/schemas/ai/foodNutrition/foodNutritionRes";
import { getNutrition } from "@/lib/barcode-food";
import { getAmountWeight, isGrams } from "@/lib/food-amount";
import { ComparedFood } from "@/lib/compare-foods";
interface ModalProps {
    open: boolean,
    onClose: () => void
    notice?: string
    initial?: Partial<FoodInfo>
    handleSaveNomal: (food: FoodInfo) => void
    addNomalFoodPending: boolean
    handleSaveDaily: (food: AddDailyMealReq, alsoSaveNomal: boolean) => void
    dailyPending: boolean
    // 둘 중 고르기에서 열면 저장하지 않고 적은 음식만 돌려준다
    onPick?: (food: ComparedFood) => void
}

export default function AddCustomMenuModal({ open, onClose, notice, initial, handleSaveDaily, dailyPending, handleSaveNomal, addNomalFoodPending, onPick }: ModalProps) {

    const [foodName, setFoodName] = useState<string>(initial?.name ?? '')
    const [calorie, setCalorie] = useState<string>(initial?.calorie?.toString() ?? '')
    const [protein, setProtein] = useState<string>(initial?.protein?.toString() ?? '')
    const [unit, setUnit] = useState<string>(initial?.unit ?? '')
    const [source, setSource] = useState<string>('')
    // 자동으로 채운 값. 이름이나 숫자를 직접 고치면 비워서 다시 계산하지 않는다.
    const [filled, setFilled] = useState<FoodInfoRes | null>(null)
    const [unitFocused, setUnitFocused] = useState(false)
    const [alsoSaveNomal, setAlsoSaveNomal] = useState(false)

    const { getFoodInfo, isFetching} = useAiFoodInfo()



    if (!open) return null;

    const weight = filled && getAmountWeight(unit, filled)
    const needsRefill = filled && !weight && !unitFocused && unit.trim() !== ''

    const getValidateFood = () =>{
        if(!calorie.trim() || !protein.trim()){
            toast.error('칼로리와 단백질을 입력해주세요')
            return
        }  
        const res = createFoodRequestSchema.safeParse({
            name: foodName,
            calorie: Number(calorie),
            protein: Number(protein),
            unit
        })
        if(!res.success){
            toast.error(res.error.issues[0].message ?? '작성 내용을 확인해주세요')
            return 
        }

        return res.data
    }

    const handleNomalFoodSubmit = () => {
        const food = getValidateFood()
        if(!food) return 

        handleSaveNomal(food)
    }

    // * ai가 자동으로 채워넣기
    const handleAiAutoFill = async () => {
        if (!foodName.trim()) {
            toast.dismiss()
            toast.error('음식명을 입력하고 요청해주세요')
            return
        }

        const data  = await getFoodInfo(foodName, unit)
        
        
        if(!data) return 

        fillNutrition(data, data.amount.weight)
        setUnit(data.amount.text)
        setSource(data.source ? `출처 : ${data.source}` : 'AI가 추정한 값이에요')
        setFilled(data)
        
        
        toast.success('영양 정보를 채웠어요')
    }

    const fillNutrition = (food: FoodInfoRes, amount: number) => {
        const nutrition = getNutrition(food, amount)
        setCalorie(nutrition.calorie.toString())
        setProtein(nutrition.protein?.toString() ?? '')
    }

    const handleUnitChange = (value: string) => {
        setUnit(value)
        const changed = filled && getAmountWeight(value, filled)
        if (changed) fillNutrition(filled, changed.weight)
    }



    // *새로 추가하는거니깐 기존 음식 문서에 없음
    const handleDailyFoodSubmit = () => {
        const food = getValidateFood()
        if(!food) return 

        if (onPick) {
            // 채운 값을 직접 고쳤으면 출처를 적지 않는다
            onPick({ ...food, source: filled ? filled.source ?? 'AI가 추정한 값이에요' : undefined })
            return
        }
        handleSaveDaily(food, alsoSaveNomal)
    }

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    return (
        <AnimatePresence>
            {open && (
                <div
                    data-vaul-no-drag
                    onClick={handleOverlayClick}
                    className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="relative flex max-h-full w-full max-w-[420px] flex-col overflow-y-auto rounded-sheet bg-card p-6 shadow-2xl"
                    >
                        <div className="mb-5 flex items-center justify-between gap-2">
                            <h2 className="text-xl font-bold tracking-tight">{onPick ? '어떤 음식이 고민돼요?' : '어떤 음식을 드셨어요?'}</h2>
                            <button
                                type="button"
                                aria-label="닫기"
                                onClick={onClose}
                                className="-mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X aria-hidden="true" className="size-6" />
                            </button>
                        </div>

                        {notice && (
                            <p className="mb-4 rounded-control bg-food-lemon px-4 py-3 text-sm font-semibold">{notice}</p>
                        )}

                        <div className="space-y-3">
                            <div className="flex items-end gap-3">
                                <EditableFoodImage name={foodName} className="w-[84px] rounded-[24px]" showBadge />
                                <label className="min-w-0 flex-1">
                                    <span className="mb-1.5 ml-1 block text-sm font-semibold">음식 이름</span>
                                    <Input
                                        type="text"
                                        placeholder="예: 교촌 허니콤보"
                                        value={foodName}
                                        onChange={(e) => {
                                            setFoodName(e.target.value)
                                            setFilled(null)
                                        }}
                                    />
                                </label>
                            </div>
                            <p className="ml-1 text-sm text-muted-foreground">브랜드까지 적으면 더 정확하게 찾아요</p>

                            <label className="block">
                                <span className="mb-1.5 ml-1 block text-sm font-semibold">제공량</span>
                                <Input
                                    type="text"
                                    placeholder="예: 1마리, 1개, 250g"
                                    value={unit}
                                    onChange={(e) => handleUnitChange(e.target.value)}
                                    onFocus={() => setUnitFocused(true)}
                                    onBlur={() => setUnitFocused(false)}
                                />
                            </label>

                            <Button
                                type="button"
                                onClick={handleAiAutoFill}
                                disabled={isFetching || foodName.length === 0}
                                size="sm"
                                variant="secondary"
                                className="w-full"
                            >
                                <Image src="/fuelly-expert-profile.webp" alt="" width={56} height={56} className="size-7 object-contain" />
                                {isFetching ? '분석 중...' : 'AI 자동 채우기'}
                            </Button>

                            <div className="grid grid-cols-2 gap-3">
                                <label className="block rounded-control border-2 border-transparent bg-background px-3 py-3 min-[375px]:px-4 transition-colors focus-within:border-ring">
                                    <span className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                                        <i className="size-2.5 rounded-full bg-primary" />
                                        칼로리
                                    </span>
                                    <span className="flex items-baseline gap-1">
                                        <input
                                            type="number"
                                            placeholder="0"
                                            value={calorie}
                                            onChange={(e) => {
                                                setCalorie(e.target.value)
                                                setFilled(null)
                                            }}
                                            className="w-full min-w-0 bg-transparent text-[22px] font-extrabold min-[375px]:text-[28px] leading-tight tracking-tight outline-none placeholder:text-muted-foreground/50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                        />
                                        <span className="shrink-0 whitespace-nowrap text-sm font-bold text-muted-foreground min-[375px]:text-base">kcal</span>
                                    </span>
                                </label>
                                <label className="block rounded-control border-2 border-transparent bg-background px-3 py-3 min-[375px]:px-4 transition-colors focus-within:border-ring">
                                    <span className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                                        <i className="size-2.5 rounded-full bg-protein" />
                                        단백질
                                    </span>
                                    <span className="flex items-baseline gap-1">
                                        <input
                                            type="number"
                                            placeholder="0"
                                            value={protein}
                                            onChange={(e) => {
                                                setProtein(e.target.value)
                                                setFilled(null)
                                            }}
                                            className="w-full min-w-0 bg-transparent text-[22px] font-extrabold min-[375px]:text-[28px] leading-tight tracking-tight outline-none placeholder:text-muted-foreground/50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                        />
                                        <span className="shrink-0 whitespace-nowrap text-sm font-bold text-muted-foreground min-[375px]:text-base">g</span>
                                    </span>
                                </label>
                            </div>
                        </div>

                        {(needsRefill || (weight && !isGrams(unit))) && (
                            <p className="mt-3 rounded-control bg-food-lemon px-4 py-3 text-sm font-semibold">
                                {weight
                                    ? `${unit.trim()} ${filled.base === 'g' ? '무게를' : '양을'} ${weight.estimated ? '약 ' : ''}${Math.round(weight.weight)}${filled.base === 'g' ? 'g으로' : 'ml로'} 계산했어요.${weight.estimated ? ' 다르면 제공량을 고쳐 주세요.' : ''}`
                                    : 'AI 자동 채우기를 다시 누르면 바꾼 제공량에 맞게 채워 드려요.'}
                            </p>
                        )}

                        {source && 
                            <p className="text-muted-foreground mt-3 pl-2 text-sm">
                                *{source}
                            </p>
                        }

                        {!onPick && (
                            <label className="mt-3 flex min-h-11 w-fit cursor-pointer items-center gap-2.5 px-1 font-semibold">
                                <Checkbox
                                    checked={alsoSaveNomal}
                                    onCheckedChange={(checked) => setAlsoSaveNomal(checked === true)}
                                    className="size-6"
                                />
                                내 음식에도 저장
                            </label>
                        )}

                        <div className="mt-2 flex flex-col gap-1">
                            <Button
                                onClick={handleDailyFoodSubmit}
                                disabled={dailyPending}
                                className="w-full"
                            >
                                {onPick ? '이 음식 고르기' : dailyPending ? '추가 중...' : '오늘 식단에 추가'}
                            </Button>
                            {!onPick && (
                                <button
                                    type="button"
                                    onClick={handleNomalFoodSubmit}
                                    disabled={addNomalFoodPending}
                                    className="min-h-11 cursor-pointer rounded-full text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:cursor-wait disabled:opacity-60"
                                >
                                    {addNomalFoodPending ? '저장 중...' : '저장만 하기'}
                                </button>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}