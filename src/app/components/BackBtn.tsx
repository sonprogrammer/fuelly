'use client'

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function BackBtn() {
    const router = useRouter()

    return (
        <Button
            type="button"
            onClick={() => router.back()}
            variant="neutral"
            className="flex-1"
        >
            <ArrowLeft />
            돌아가기
        </Button>
    )
}