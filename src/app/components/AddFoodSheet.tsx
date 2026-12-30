'use client'

import AddMenu from "@/app/components/AddMenu"
import { SavedTable } from "@/app/components/save-page"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { cn } from "@/lib/utils"
import { ChevronLeft, Heart, Plus, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

// 하단 메뉴 가운데의 + 버튼. 어느 화면에서든 식단 화면과 같은 음식 추가를 창으로 연다.
export default function AddFoodSheet() {
    const [open, setOpen] = useState(false)
    const [showSaved, setShowSaved] = useState(false)
    const contentRef = useRef<HTMLDivElement>(null)

    // vaul은 키보드가 올라오면 창 높이를 줄이는데, 내려간 뒤 되돌리지 않을 때가 있어 여기서 지운다
    useEffect(() => {
        const viewport = window.visualViewport
        if (!viewport) return

        const restoreHeight = () => {
            const keyboardOpen = window.innerHeight - viewport.height > 60
            if (keyboardOpen) return
            contentRef.current?.style.removeProperty('height')
            contentRef.current?.style.removeProperty('bottom')
        }
        viewport.addEventListener('resize', restoreHeight)
        return () => viewport.removeEventListener('resize', restoreHeight)
    }, [])

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen)
        if (nextOpen) setShowSaved(false)
    }

    return (
        <Drawer open={open} onOpenChange={handleOpenChange}>
            <DrawerTrigger
                aria-label="음식 추가"
                className="-mt-5 grid size-[68px] min-[375px]:-mt-6 min-[375px]:size-[76px] shrink-0 cursor-pointer place-items-center rounded-full border-[5px] border-card bg-primary text-primary-foreground transition-transform active:scale-95 motion-reduce:transition-none"
            >
                <Plus aria-hidden="true" className="size-8" strokeWidth={2.8} />
            </DrawerTrigger>

            <DrawerContent ref={contentRef} className="h-[92dvh] data-[vaul-drawer-direction=bottom]:mt-0 data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
                <div className={cn("flex shrink-0 items-center gap-1 py-2 pr-3", showSaved ? "pl-4" : "pl-5")}>
                    {showSaved && (
                        <button
                            type="button"
                            onClick={() => setShowSaved(false)}
                            className="mr-auto flex min-h-11 cursor-pointer items-center gap-1 rounded-full bg-muted pl-2.5 pr-4 text-sm font-semibold transition-colors hover:bg-border"
                        >
                            <ChevronLeft aria-hidden="true" className="size-5" />
                            음식 추가로 돌아가기
                        </button>
                    )}
                    <DrawerTitle className={showSaved ? "sr-only" : "flex-1 tracking-tight"}>{showSaved ? '즐겨찾기' : '음식 추가'}</DrawerTitle>
                    <DrawerDescription className="sr-only">먹은 음식을 찾아서 오늘 식단에 추가합니다</DrawerDescription>
                    {!showSaved && (
                        <button
                            type="button"
                            onClick={() => setShowSaved(true)}
                            className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-muted"
                        >
                            <Heart aria-hidden="true" className="size-5" fill="#EC4899" color="#EC4899" />
                            즐겨찾기
                        </button>
                    )}
                    <DrawerClose
                        aria-label="닫기"
                        className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X aria-hidden="true" className="size-6" />
                    </DrawerClose>
                </div>

                {/* 돌아왔을 때 검색어와 탭이 남아 있도록 숨기기만 한다 */}
                <div className={cn("min-h-0 flex-1 overflow-y-auto px-5 pb-(--sheet-bottom) pt-1 [--food-list-height:none] [--sheet-bottom:calc(32px+env(safe-area-inset-bottom))]", showSaved && "hidden")}>
                    <AddMenu className="p-0 shadow-none lg:p-0" />
                </div>
                {showSaved && (
                    <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-[calc(32px+env(safe-area-inset-bottom))] pt-1">
                        <SavedTable className="px-0 shadow-none lg:px-0" />
                    </div>
                )}
            </DrawerContent>
        </Drawer>
    )
}
