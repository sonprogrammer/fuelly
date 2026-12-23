'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react"
import useRegularLogin from "@/hooks/useRegularLogin"
import { Mail, Lock, LogIn } from 'lucide-react'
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

            <div className="h-full flex flex-col justify-center items-center bg-background px-4">
                <div className="w-full max-w-sm flex flex-col">

                    <div className="text-center mb-8">
                        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-4">FUELLY</p>
                        <h1 className="text-2xl font-bold text-foreground mb-2">다시 오셨군요</h1>
                        <p className="text-sm text-muted-foreground">오늘도 건강한 하루를 기록해보세요</p>
                    </div>

                    <div className="space-y-3 mb-4">
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground group-focus-within:text-primary-text transition-colors" />
                            <Input
                                type="text"
                                autoComplete="username"
                                placeholder="닉네임"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-card pl-12"
                                required
                            />
                        </div>

                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground group-focus-within:text-primary-text transition-colors" />
                            <Input
                                type="password"
                                placeholder="비밀번호"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-card pl-12"
                                required
                            />
                        </div>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer mb-6 px-1">
                        <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                            className="size-5 cursor-pointer accent-primary"
                        />
                        <span className="text-sm text-muted-foreground">아이디 저장</span>
                    </label>

                    <div className="flex flex-col gap-3">
                        <Button
                            onClick={handleRegularLogin}
                            className="w-full"
                        >
                            <LogIn />
                            로그인
                        </Button>


                    </div>

                    <p className="text-center text-xs text-muted-foreground mt-8">
                        아직 회원이 아니신가요?{' '}
                        <a href="/signup" className="text-primary-text hover:text-primary-text transition-colors">
                            회원가입
                        </a>
                    </p>
                </div>
            </div>

            <TermBottomSheet open={termOpen} />
        </>
    )
}