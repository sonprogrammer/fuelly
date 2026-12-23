'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Database, Loader2, AlertCircle, RotateCcw, Plus, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react';
import MenuItem from './MenuItem'
import AddCustomMenuModal from './AddCustomMenuModal'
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
    const user = useUserStore(state => state.user)


    const { mutate: deleteFood, isPending: deleting } = useDeleteMyFoods()
    const { data, isPending, isError, refetch } = useGetNomalFoods()
    const { mutate: saveNomalFood, isPending: addNomalFoodPending } = usePostAddCustomFood()
    const { mutate: saveDailyFoods, isPending: dailyPending } = usePostFoodToDailyMeal()
    const { mutate: toggleSave } = useToggleSaveFood()
    const { data: savedFoods } = useGetSavedFood()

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
                toast.success(`${food.name}이(가) 일반 음식에 추가되었습니다!`)
            },
        });
    };

    const handleSaveDaily = (food: AddDailyMealReq) => {
        saveDailyFoods(food, {
            onSuccess: () => {
                handleModalClose()
                toast.success(`${food.name}이(가) 식단에 추가되었습니다!`)
            },
        });
    };


    return (
        <>
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-secondary rounded-lg">
                        <Database className="w-4 h-4 text-primary-text" />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold text-foreground">음식 검색</h2>
                        <p className="text-xs text-muted-foreground">자주 먹는 음식을 빠르게 추가하세요</p>
                    </div>
                </div>
                <Button
                    onClick={handleModalOpenClick}
                    size="sm"
                    variant="secondary"
                    className="shrink-0"
                >
                    <Plus className="w-3.5 h-3.5" />
                    직접 입력
                </Button>
            </div>

            <div className="relative mb-4">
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

            <div className="flex gap-1 mb-4 bg-muted p-1 rounded-2xl">
                <button
                    onClick={() => setTab('all')}
                    className={`flex-1 flex items-center justify-center gap-1.5 min-h-11 text-sm font-semibold rounded-xl transition-all
                    ${tab === 'all' ? 'bg-card text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                    전체
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === 'all' ? 'bg-secondary text-primary-text' : 'bg-card text-muted-foreground'}`}>
                        {allFoodsCount}
                    </span>
                </button>
                <button
                    onClick={() => setTab('mine')}
                    className={`flex-1 flex items-center justify-center gap-1.5 min-h-11 text-sm font-semibold rounded-xl transition-all
                    ${tab === 'mine' ? 'bg-card text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                    내가 추가한 목록
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === 'mine' ? 'bg-secondary text-primary-text' : 'bg-card text-muted-foreground'}`}>
                        {myFoodsCount}
                    </span>
                </button>
            </div>

            {isPending && (
                <div className='w-full flex justify-center py-10'>
                    <Loader2 className="w-8 h-8 text-primary-text animate-spin" />
                </div>
            )}

            {isError && (
                <div className="flex flex-col items-center justify-center py-10 px-5 text-center border border-dashed border-destructive/40 rounded-xl bg-destructive/10">
                    <AlertCircle className="w-10 h-10 text-destructive mb-3" />
                    <p className="text-sm font-medium text-destructive">데이터를 불러오지 못했습니다</p>
                    <p className="text-xs text-destructive mt-1 mb-4">네트워크 상태를 확인하거나 다시 시도해주세요.</p>
                    <button
                        onClick={() => refetch()}
                        className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground text-sm rounded-lg hover:bg-destructive/85 transition-colors"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                        다시 시도
                    </button>
                </div>
            )}

            {!isPending && !isError && (
                <div className="border border-border rounded-xl overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border max-h-96 overflow-y-auto">
                        {filteredFoods?.length === 0 ? (
                            <div className="col-span-2 flex flex-col items-center justify-center py-10 text-center">
                                <Search className="w-8 h-8 text-muted-foreground mb-2" />
                                <p className="text-sm text-muted-foreground">검색 결과가 없습니다</p>
                            </div>
                        ) : (
                            filteredFoods?.map((food: Food) => {
                                const foodId = food._id
                                return (
                                <MenuItem
                                    key={foodId ?? food.name}
                                    item={food}
                                    type="add"
                                    add={() =>handleSaveDaily(food)}
                                    handleSaveToggle={() => handleSaveToggle(foodId)}
                                    isSaved={savedFoodIdSet.has(food._id)}
                                    isMine={isMine(food.createdBy ?? '')}
                                    foodDelete={() => setTargetFood(food)}
                                />
                            )})
                        )}
                    </div>
                </div>
            )}

            {modalOpen && (
                <AddCustomMenuModal
                    open={modalOpen}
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