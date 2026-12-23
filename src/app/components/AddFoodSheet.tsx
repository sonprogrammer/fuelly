'use client'

import AddMenu from "@/app/components/AddMenu"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Heart, Plus, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// 하단 메뉴 가운데의 + 버튼. 어느 화면에서든 식단 화면과 같은 음식 추가를 창으로 연다.
export default function AddFoodSheet() {
    const [open, setOpen] = useState(false)

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger
                aria-label="음식 추가"
                className="-mt-5 grid size-[68px] min-[375px]:-mt-6 min-[375px]:size-[76px] shrink-0 cursor-pointer place-items-center rounded-full border-[5px] border-card bg-primary text-primary-foreground transition-transform active:scale-95 motion-reduce:transition-none"
            >
                <Plus aria-hidden="true" className="size-8" strokeWidth={2.8} />
            </DrawerTrigger>

            <DrawerContent className="h-[92dvh] data-[vaul-drawer-direction=bottom]:mt-0 data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
                <div className="flex shrink-0 items-center gap-1 py-2 pl-5 pr-3">
                    <DrawerTitle className="flex-1 tracking-tight">음식 추가</DrawerTitle>
                    <DrawerDescription className="sr-only">먹은 음식을 찾아서 오늘 식단에 추가합니다</DrawerDescription>
                    <Link
                        href="/saved"
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-muted"
                    >
                        <Heart aria-hidden="true" className="size-5" fill="#EC4899" color="#EC4899" />
                        즐겨찾기
                    </Link>
                    <DrawerClose
                        aria-label="닫기"
                        className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X aria-hidden="true" className="size-6" />
                    </DrawerClose>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-1 [--food-list-height:none]">
                    <AddMenu className="p-0 shadow-none lg:p-0" />
                </div>
            </DrawerContent>
        </Drawer>
    )
}
