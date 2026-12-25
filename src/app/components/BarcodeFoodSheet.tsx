'use client'

import { EditableFoodImage } from '@/app/components/EditableFoodImage'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { getAmountOptions, getNutrition } from '@/lib/barcode-food'
import { ComparedFood } from '@/lib/compare-foods'
import { BarcodeFood } from '@/schemas/food/barcodeFood'
import { createFoodRequestSchema } from '@/schemas/food/addNomalfood'
import { AddDailyMealReq } from '@/types/dailyMeal'
import { motion } from 'framer-motion'
import { Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

interface Props {
    code: string
    food?: BarcodeFood | null // 아직 찾는 중이면 비어 있다
    onClose: () => void
    handleSaveDaily: (food: AddDailyMealReq, alsoSaveNomal: boolean) => void
    dailyPending: boolean
    // 둘 중 고르기에서 열면 저장하지 않고 고른 음식만 돌려준다
    onPick?: (food: ComparedFood) => void
}

export default function BarcodeFoodSheet({ code, food, onClose, handleSaveDaily, dailyPending, onPick }: Props) {
    return (
        <div
            data-vaul-no-drag
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 lg:items-center lg:p-4"
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="barcode-food-title"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full w-full max-w-[480px] flex-col overflow-y-auto rounded-t-sheet bg-card px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-4 shadow-2xl lg:rounded-sheet"
            >
                <div className="mb-3 flex items-center justify-between gap-2">
                    <h2 id="barcode-food-title" className="text-xl font-bold tracking-tight">
                        {!food ? '제품을 찾고 있어요' : onPick ? '얼마나 드실 거예요?' : '얼마나 드셨어요?'}
                    </h2>
                    <button
                        type="button"
                        aria-label="닫기"
                        onClick={onClose}
                        className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X aria-hidden="true" className="size-6" />
                    </button>
                </div>

                {food
                    ? <AmountForm code={code} food={food} handleSaveDaily={handleSaveDaily} dailyPending={dailyPending} onPick={onPick} />
                    : (
                        <div className="grid h-40 place-items-center">
                            <Loader2 className="size-8 animate-spin text-primary-text" />
                        </div>
                    )}
            </motion.div>
        </div>
    )
}

function AmountForm({ code, food, handleSaveDaily, dailyPending, onPick }: { food: BarcodeFood } & Pick<Props, 'code' | 'handleSaveDaily' | 'dailyPending' | 'onPick'>) {
    const options = getAmountOptions(food)
    const toInputs = (amount: number) => {
        const { calorie, protein } = getNutrition(food, amount)
        return { calorie: String(calorie), protein: protein === null ? '' : String(protein) }
    }

    const [selected, setSelected] = useState<number | 'custom'>(0)
    const [amount, setAmount] = useState(String(options[0].amount))
    const [nutrition, setNutrition] = useState(() => toInputs(options[0].amount))
    const [alsoSaveNomal, setAlsoSaveNomal] = useState(false)

    const changeAmount = (value: string) => {
        setAmount(value)
        setNutrition(toInputs(Number(value)))
    }

    const handleSubmit = () => {
        if (!(Number(amount) > 0)) {
            toast.error('먹은 양을 입력해주세요')
            return
        }
        if (!nutrition.calorie.trim() || !nutrition.protein.trim()) {
            toast.error('칼로리와 단백질을 입력해주세요')
            return
        }
        const res = createFoodRequestSchema.safeParse({
            name: food.name,
            calorie: Number(nutrition.calorie),
            protein: Number(nutrition.protein),
            unit: `${Number(amount)}${food.unit}`
        })
        if (!res.success) {
            toast.error(res.error.issues[0].message)
            return
        }
        if (onPick) {
            onPick({ ...res.data, source: `${food.source} 자료` })
            return
        }
        handleSaveDaily(res.data, alsoSaveNomal)
    }

    return (
        <>
            <div className="mb-4 flex items-center gap-3.5">
                <EditableFoodImage name={food.name} className="w-[76px] rounded-[22px]" showBadge />
                <div className="min-w-0">
                    <p className="line-clamp-2 text-xl font-bold tracking-tight">{food.name}</p>
                    {food.total && <p className="text-sm text-muted-foreground">한 개 전체 {food.total.toLocaleString()}{food.unit}</p>}
                </div>
            </div>

            <div role="group" aria-label="먹은 양" className="mb-3 grid auto-cols-fr grid-flow-col gap-2">
                {options.map((option, index) => (
                    <AmountButton
                        key={option.label}
                        label={option.label}
                        description={food.total ? `${option.amount.toLocaleString()}${food.unit}` : '기준 양'}
                        pressed={selected === index}
                        onClick={() => {
                            setSelected(index)
                            changeAmount(String(option.amount))
                        }}
                    />
                ))}
                <AmountButton
                    label="직접"
                    description={`${food.unit} 입력`}
                    pressed={selected === 'custom'}
                    onClick={() => setSelected('custom')}
                />
            </div>

            {selected === 'custom' && (
                <label className="mb-3 flex h-14 items-center rounded-control border-2 border-transparent bg-background px-4 transition-colors focus-within:border-ring">
                    <span className="shrink-0 text-sm font-semibold text-muted-foreground">먹은 양</span>
                    <input
                        type="number"
                        inputMode="decimal"
                        autoFocus
                        value={amount}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => changeAmount(e.target.value)}
                        className="w-full min-w-0 bg-transparent px-1 text-right text-[22px] font-extrabold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <span className="font-bold text-muted-foreground">{food.unit}</span>
                </label>
            )}

            <div className="grid grid-cols-2 gap-3">
                <NutritionInput
                    label="칼로리"
                    unit="kcal"
                    color="bg-primary"
                    value={nutrition.calorie}
                    onChange={(calorie) => setNutrition(prev => ({ ...prev, calorie }))}
                />
                <NutritionInput
                    label="단백질"
                    unit="g"
                    color="bg-protein"
                    value={nutrition.protein}
                    onChange={(protein) => setNutrition(prev => ({ ...prev, protein }))}
                />
            </div>

            <p className="mt-2.5 px-1 text-sm text-muted-foreground">
                {/* Open Food Facts는 출처 링크와 이용 조건(ODbL)을 함께 보여 줘야 한다 */}
                {food.source === 'Open Food Facts'
                    ? <><a href={`https://world.openfoodfacts.org/product/${code}`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open Food Facts</a>(ODbL)</>
                    : food.source} 자료 · 100{food.unit}당 {Math.round(food.calorie)}kcal
            </p>

            {!onPick && (
                <label className="my-1.5 flex min-h-11 w-fit cursor-pointer items-center gap-2.5 px-1 font-semibold">
                    <Checkbox
                        checked={alsoSaveNomal}
                        onCheckedChange={(checked) => setAlsoSaveNomal(checked === true)}
                        className="size-6"
                    />
                    내 음식에도 저장
                </label>
            )}

            <Button onClick={handleSubmit} disabled={dailyPending} className={onPick ? 'mt-4 w-full shrink-0' : 'w-full shrink-0'}>
                {onPick ? '이 음식 고르기' : dailyPending ? '추가 중...' : '오늘 식단에 추가'}
            </Button>
        </>
    )
}

function AmountButton({ label, description, pressed, onClick }: { label: string, description: string, pressed: boolean, onClick: () => void }) {
    return (
        <button
            type="button"
            aria-pressed={pressed}
            onClick={onClick}
            className={`min-h-16 rounded-control px-2 leading-snug transition-colors ${pressed ? 'bg-foreground text-card' : 'bg-background hover:bg-muted'}`}
        >
            <span className="block font-bold">{label}</span>
            <span className={`block text-sm ${pressed ? 'opacity-80' : 'text-muted-foreground'}`}>{description}</span>
        </button>
    )
}

function NutritionInput({ label, unit, color, value, onChange }: { label: string, unit: string, color: string, value: string, onChange: (value: string) => void }) {
    return (
        <label className="block rounded-control border-2 border-transparent bg-background px-3 py-3 transition-colors focus-within:border-ring min-[375px]:px-4">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                <i className={`size-2.5 rounded-full ${color}`} />
                {label}
            </span>
            <span className="flex items-baseline gap-1">
                <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-[22px] font-extrabold leading-tight tracking-tight outline-none [appearance:textfield] placeholder:text-muted-foreground/50 min-[375px]:text-[28px] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <span className="shrink-0 text-sm font-bold text-muted-foreground min-[375px]:text-base">{unit}</span>
            </span>
        </label>
    )
}
