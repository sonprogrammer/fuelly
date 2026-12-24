'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Loader2, AlertCircle, RotateCcw, Plus, X, ListChecks } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react';
import MenuItem from './MenuItem'
import AddCustomMenuModal from './AddCustomMenuModal'
import BarcodeFoodSheet from './BarcodeFoodSheet'
import BarcodeScanner from './BarcodeScanner'
import { useGetBarcodeFood, useRememberBarcodeFood } from '@/hooks/useBarcodeFood'
import useGetNomalFoods from '@/hooks/useGetNomalFoods'
import usePostFoodToDailyMeal from '@/hooks/usePostFoodToDailyMeal'
import useToggleSaveFood from '@/hooks/useToggleSaveFood'
import useGetSavedFood from '@/hooks/useGetSavedFood'
import usePostAddCustomFood from '@/hooks/usePostAddCustomFood'
import { Food, FoodInfo } from '@/types/food'
import { toast } from 'react-hot-toast'
import { useUserStore } from '@/store/userStore';
import { useDeleteMyFoods } from '@/hooks/useDeleteMyFoods';
import { DeleteConfimModal } from '@/app/components/DeleteConfimModal';
import { AddDailyMealReq } from '@/types/dailyMeal';


export default function AddNomalMenu() {
    const [searchQuery, setSearchQuery] = useState('');
    const [debounceQuery, setDebounceQuery] = useState(searchQuery)
    const [modalOpen, setModalOpen] = useState<boolean>(false)
    const [tab, setTab] = useState('all')
    const [targetFood, setTargetFood] = useState<Food | null>(null)
    const [scannerOpen, setScannerOpen] = useState(false)
    const [barcode, setBarcode] = useState<string | null>(null)
    // 여러 개 고르기에서 음식 id마다 고른 개수. 고르는 중이 아니면 null
    const [picked, setPicked] = useState<Record<string, number> | null>(null)
    const user = useUserStore(state => state.user)


    const { mutate: deleteFood, isPending: deleting } = useDeleteMyFoods()
    const { data, isPending, isError, refetch } = useGetNomalFoods()
    const { mutate: saveNomalFood, isPending: addNomalFoodPending } = usePostAddCustomFood()
    const { mutate: saveDailyFoods, isPending: dailyPending } = usePostFoodToDailyMeal()
    const { mutate: toggleSave } = useToggleSaveFood()
    const { data: savedFoods } = useGetSavedFood()
    const { data: barcodeResult, isPending: barcodePending, isError: barcodeError } = useGetBarcodeFood(barcode)
    const { mutate: rememberBarcodeFood } = useRememberBarcodeFood()

    useEffect(() => {
        const debounceHandleer = setTimeout(() => {
            setDebounceQuery(searchQuery)
        }, 500)
        return () => clearTimeout(debounceHandleer)
    }, [searchQuery])

    //* 탭과 검색어 따른 필터
    const filteredFoods = useMemo(() => {
        return data?.filter((food: Food) => {
            const matchesSearch = food.name.includes(debounceQuery.toLowerCase())
            const matchestab = tab === 'all' ? true : food.createdBy !== 'system'
            return matchesSearch && matchestab
        })
    }, [data, debounceQuery, tab])

    //* 유저가 만든 음식의 갯수
    const myFoodsCount = data?.filter((food: Food) =>
        food.createdBy !== 'system' && food.createdBy === user?._id
    ).length || 0

    // * 저장된 모든 음식의 종류 (기본 퐇마)
    const allFoodsCount = data?.length ?? 0


    const isMine = (createdBy?: string) => {
        return createdBy !== 'system' && createdBy === user?._id
    }

    const savedFoodIdSet = new Set((savedFoods ?? []).map((item) => item.food._id))


    const handleModalOpenClick = () => {
        setModalOpen(true)
    }

    const handleModalClose = () => {
        setModalOpen(false)
        setBarcode(null)
    }

    // 바코드를 읽는 순간 카메라를 닫고 제품을 찾는다
    const handleBarcodeDetect = (code: string) => {
        setScannerOpen(false)
        setBarcode(code)
    }

    // 찾지 못한 제품은 직접 입력 창으로 이어 준다
    const barcodeNotFound = barcode !== null && !barcodePending && !barcodeResult?.food
    const barcodeNotice = barcodeError
        ? '지금은 제품을 찾을 수 없어요. 잠시 뒤 다시 찍거나, 포장지에 적힌 칼로리와 단백질을 적어 주세요.'
        : barcodeResult?.mine
            ? '지난번에 적은 내용이에요. 맞는지 확인하고 추가해 주세요.'
            : '아직 영양정보가 없는 제품이에요. 포장지에 적힌 칼로리와 단백질을 적어 주세요. 한 번 적으면 다음부터 기억해요.'

    // 자료에 없는 제품에 직접 적은 값은 다음에 같은 바코드를 찍을 때 다시 보여 준다
    const rememberIfBarcode = ({ name, calorie, protein, unit }: FoodInfo) => {
        if (barcode !== null && barcodeNotFound && !barcodeError) {
            rememberBarcodeFood({ code: barcode, name, calorie, protein, unit })
        }
    }


    // 검색이나 탭으로 가려진 음식도 고른 그대로 유지한다
    const pickedFoods = (data ?? []).filter(food => picked?.[food._id])
    const pickedMeals = pickedFoods.flatMap(food => Array<Food>(picked?.[food._id] ?? 0).fill(food))
    const pickedCalorie = Math.round(pickedMeals.reduce((sum, food) => sum + food.calorie, 0))

    const handleSavePicked = () => {
        saveDailyFoods(pickedMeals, {
            onSuccess: () => {
                setPicked(null)
                const [first, ...others] = pickedFoods
                toast.success(others.length ? `${first.name} 외 ${others.length}가지가 식단에 추가되었습니다!` : `${first.name}이(가) 식단에 추가되었습니다!`)
            }
        })
    }

    // !이름은 세이브지만 토글 기증임 좋아요 취소 등록 둘다 가능
    const handleSaveToggle = (foodId: string) => {
        const isCurrentlySaved = savedFoodIdSet.has(foodId)
        toggleSave(foodId, {
            onSuccess: () => {
                if (isCurrentlySaved) {
                    toast('즐겨찾기에서 삭제되었습니다.');
                } else {
                    toast.success('즐겨찾기에 저장되었습니다!');
                }
            }
        })
    }

    const handleSaveNomal = (food: FoodInfo) => {
        saveNomalFood(food, {
            onSuccess: () => {
                handleModalClose()
                rememberIfBarcode(food)
                toast.success(`${food.name}이(가) 내 음식에 저장되었습니다!`)
            },
        });
    };

    const handleSaveDaily = (food: AddDailyMealReq, alsoSaveNomal = false) => {
        saveDailyFoods(food, {
            onSuccess: () => {
                handleModalClose()
                rememberIfBarcode(food)
                toast.success(`${food.name}이(가) 식단에 추가되었습니다!`)
                // 식단에 들어간 뒤에만 저장한다. 저장만 실패하면 훅이 따로 알려 준다.
                if (alsoSaveNomal) handleSaveNomal(food)
            },
        });
    };


    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold tracking-tight">뭐 드셨어요?</h2>
                    <p className="text-sm text-muted-foreground">먹은 음식을 찾아서 추가하세요</p>
                </div>
                <Button
                    onClick={handleModalOpenClick}
                    size="sm"
                    variant="secondary"
                    className="shrink-0"
                >
                    <Plus />
                    직접 입력
                </Button>
            </div>

            <div className="relative mb-3">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="음식 이름으로 검색"
                    className="px-12"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery.length !== 0 &&
                    <X onClick={() => setSearchQuery('')}
                        className='text-muted-foreground absolute right-4 top-1/2 -translate-y-1/2 size-5 hover:text-foreground cursor-pointer' />
                }
            </div>

            <div className="@container mb-3 flex gap-2">
                <button
                    onClick={() => setTab('all')}
                    aria-pressed={tab === 'all'}
                    className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors
                    ${tab === 'all' ? 'bg-foreground text-card' : 'bg-background text-muted-foreground hover:text-foreground'}`}
                >
                    전체
                    <span className="ml-1.5">
                        {allFoodsCount}
                    </span>
                </button>
                <button
                    onClick={() => setTab('mine')}
                    aria-pressed={tab === 'mine'}
                    className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors
                    ${tab === 'mine' ? 'bg-foreground text-card' : 'bg-background text-muted-foreground hover:text-foreground'}`}
                >
                    내 음식
                    <span className="ml-1.5">
                        {myFoodsCount}
                    </span>
                </button>
                <button
                    type="button"
                    aria-label="바코드로 음식 찾기"
                    onClick={() => setScannerOpen(true)}
                    className="ml-auto flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-full bg-secondary px-2 text-sm font-bold text-secondary-foreground transition active:scale-95 @min-[290px]:pr-3.5"
                >
                    <Image src="/icons/barcode.svg" alt="" width={60} height={60} className="size-7" />
                    {/* 자리가 좁으면 그림만 보여 준다 */}
                    <span className="hidden @min-[290px]:inline">바코드</span>
                </button>
            </div>

            {isPending && (
                <div className='w-full flex justify-center py-10'>
                    <Loader2 className="w-8 h-8 text-primary-text animate-spin" />
                </div>
            )}

            {isError && (
                <div className="flex flex-col items-center rounded-control bg-destructive/10 px-5 py-10 text-center text-destructive">
                    <AlertCircle className="mb-3 size-10" />
                    <p className="font-bold">데이터를 불러오지 못했습니다</p>
                    <p className="mb-4 mt-1 text-sm">네트워크 상태를 확인하거나 다시 시도해주세요.</p>
                    <Button
                        onClick={() => refetch()}
                        size="sm"
                        variant="destructive"
                    >
                        <RotateCcw />
                        다시 시도
                    </Button>
                </div>
            )}

            {!isPending && !isError && (
                <div>
                    <div className="flex min-h-11 items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground">
                            {picked ? '먹은 만큼 +를 눌러 담으세요' : '+를 누르면 바로 추가돼요'}
                        </p>
                        <button
                            type="button"
                            onClick={() => setPicked(picked ? null : {})}
                            className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-bold text-primary-text transition-colors hover:bg-muted"
                        >
                            {picked ? '취소' : <><ListChecks aria-hidden="true" className="size-5" />여러 개 고르기</>}
                        </button>
                    </div>
                    <div className="grid max-h-[var(--food-list-height,480px)] grid-cols-1 gap-x-6 overflow-y-auto md:grid-cols-2 lg:grid-cols-1">
                        {filteredFoods?.length === 0 ? (
                            <div className="col-span-full flex flex-col items-center py-8 text-center">
                                <Image src="/food/fork_and_knife_with_plate.webp" alt="" width={192} height={192} unoptimized className="mb-3 size-24" />
                                <p className="text-lg font-bold">검색 결과가 없습니다</p>
                                <p className="mt-0.5 text-sm text-muted-foreground">직접 입력으로 새 음식을 추가할 수 있어요</p>
                            </div>
                        ) : (
                            filteredFoods?.map((food: Food) => {
                                const foodId = food._id
                                return (
                                <MenuItem
                                    key={foodId ?? food.name}
                                    item={food}
                                    type={picked ? 'pick' : 'add'}
                                    picked={picked?.[foodId]}
                                    onPick={count => setPicked({ ...picked, [foodId]: count })}
                                    add={() =>handleSaveDaily(food)}
                                    handleSaveToggle={() => handleSaveToggle(foodId)}
                                    isSaved={savedFoodIdSet.has(food._id)}
                                    isMine={isMine(food.createdBy ?? '')}
                                    foodDelete={() => setTargetFood(food)}
                                />
                            )})
                        )}
                    </div>
                    {picked && (
                        // 목록이 길어도 화면 아래에 붙어 있고, 하단 메뉴의 + 버튼과 겹치지 않게 아래를 비운다
                        <div className="sticky bottom-[calc(-1*var(--sheet-bottom,0px))] -mb-[var(--sheet-bottom,20px)] bg-card pb-[max(var(--sheet-bottom,0px),32px)] pt-3">
                            <Button onClick={handleSavePicked} disabled={pickedMeals.length === 0 || dailyPending} className="w-full">
                                {dailyPending ? '추가 중...' : pickedMeals.length === 0 ? '먹은 음식을 골라 주세요' : `${pickedMeals.length}개, ${pickedCalorie.toLocaleString()}kcal 추가하기`}
                            </Button>
                        </div>
                    )}
                </div>
            )}

            {scannerOpen && (
                <BarcodeScanner
                    onDetect={handleBarcodeDetect}
                    onManual={() => {
                        setScannerOpen(false)
                        handleModalOpenClick()
                    }}
                    onClose={() => setScannerOpen(false)}
                />
            )}

            {barcode !== null && !barcodeNotFound && (
                <BarcodeFoodSheet
                    code={barcode}
                    food={barcodeResult?.food}
                    onClose={handleModalClose}
                    handleSaveDaily={handleSaveDaily}
                    dailyPending={dailyPending}
                />
            )}

            {(modalOpen || barcodeNotFound) && (
                <AddCustomMenuModal
                    open
                    notice={barcodeNotFound ? barcodeNotice : undefined}
                    initial={barcodeNotFound ? barcodeResult?.mine ?? { name: barcodeResult?.name ?? '' } : undefined}
                    onClose={handleModalClose}
                    handleSaveDaily={handleSaveDaily}
                    handleSaveNomal={handleSaveNomal}
                    dailyPending={dailyPending}
                    addNomalFoodPending={addNomalFoodPending}
                />
            )}

            {targetFood && (
                <DeleteConfimModal
                    food={targetFood}
                    open={!!targetFood}
                    onClose={() => setTargetFood(null)}
                    deleting={deleting}
                    onConfirm={(food) => {
                        deleteFood(food)
                        setTargetFood(null)
                    }}
                />
            )}
        </>

    )
}