'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react"
import useRegularLogin from "@/hooks/useRegularLogin"
import Image from 'next/image'
import { regularLoginReqSchema } from "@/schemas/user/login/regularLoginReq"
import toast from "react-hot-toast"
import { useAgreementStore } from "@/store/agreementsStore"
import { TermBottomSheet } from "@/app/components/term-bottomsheet"


export default function LoginPage() {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [remember, setRemember] = useState<boolean>(false)
    const termOpen = useAgreementStore(state => state.termOpen)

    const { login } = useRegularLogin()

    useEffect(() => {
        const getEmailFromLocal = localStorage.getItem('email')
        if (getEmailFromLocal) {
            Promise.resolve().then(() => setRemember(true))
            Promise.resolve().then(() => setEmail(getEmailFromLocal))
        }
    }, [])

    const handleRegularLogin = async () => {
        const res = regularLoginReqSchema.safeParse({ nickName: email, password })

        if (!res.success) {
            toast.error(res.error.issues[0].message ?? '로그인 정보를 확인해주세요')
            return
        }
        await login(res.data)
        if (remember) {
            localStorage.setItem('email', email)
        } else {
            localStorage.removeItem('email')
        }
    }

    return (
        <>

            <div className="mx-auto flex min-h-full w-full max-w-[440px] flex-col px-5 pb-[max(32px,env(safe-area-inset-bottom))] pt-7 sm:justify-center">
                <header className="mb-7 flex items-end justify-between gap-3 px-1">
                    <div>
                        <p className="text-sm font-semibold text-muted-foreground">오늘도 건강한 하루를 기록해보세요</p>
                        <h1 className="mt-1 text-title font-bold tracking-tight">다시 만나서<br />반가워요!</h1>
                    </div>
                    <Image src="/fuelly-logo.png" width={192} height={192} alt="" priority className="size-20 shrink-0 object-contain min-[375px]:size-24" />
                </header>

                <div className="space-y-4">
                    <label className="block space-y-2">
                        <span className="ml-1 text-sm font-semibold">닉네임</span>
                        <Input
                            type="text"
                            autoComplete="username"
                            placeholder="닉네임"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-card"
                            required
                        />
                    </label>

                    <label className="block space-y-2">
                        <span className="ml-1 text-sm font-semibold">비밀번호</span>
                        <Input
                            type="password"
                            placeholder="비밀번호"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-card"
                            required
                        />
                    </label>
                </div>

                <label className="my-3 flex min-h-11 w-fit cursor-pointer items-center gap-2.5 px-1">
                    <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="size-5 cursor-pointer accent-primary"
                    />
                    <span className="font-semibold">아이디 저장</span>
                </label>

                <Button
                    onClick={handleRegularLogin}
                    className="w-full"
                >
                    로그인
                </Button>

                <p className="mt-4 flex items-center justify-center text-muted-foreground">
                    아직 회원이 아니신가요?
                    <a href="/signup" className="flex min-h-11 items-center px-2 font-bold text-primary-text">
                        회원가입
                    </a>
                </p>
            </div>

            <TermBottomSheet open={termOpen} />
        </>
    )
}