'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import usePostRegister from '@/hooks/usePostRegister'
import checkEmail from '@/lib/checkEmail'
import { useState } from "react"
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import Image from 'next/image'
import { registerForm } from '@/schemas/user/login/registerForm'

const SignUpPage = () => {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [checkPassword, setCheckPassword] = useState<string>('')
    const [emailValid, setEmailValid] = useState<boolean | null>(null)
    const [isChecking, setIsChecking] = useState<boolean>(false)

    const { register } = usePostRegister()

    const handleEmailCheckClick = async () => {
        if (!email) return
        setIsChecking(true)
        const res = await checkEmail(email)
        setEmailValid(res)
        setIsChecking(false)
    }

    const passwordMatched = password && checkPassword ? password === checkPassword : null

    const handleRegisterClick = () => {
        const res = registerForm.safeParse({
            nickName: email,
            password,
            checkPassword
        })

        if (!res.success) {
            toast.error(res.error.issues[0].message??'입력 내용을 확인해주세요')
            return
        }
        if (!emailValid) {
            toast.error('이름 중복을 해주세요')
            return
        }
        const { nickName, password: validatedPassword} =res.data
        register({nickName, password: validatedPassword})
    }

    return (
        <div className="mx-auto flex min-h-full w-full max-w-[440px] flex-col px-5 pb-[max(32px,env(safe-area-inset-bottom))] pt-7 sm:justify-center">
            <header className="mb-7 flex items-end justify-between gap-3 px-1">
                <div>
                    <p className="text-sm font-semibold text-muted-foreground">건강한 식단, 같이 시작해요</p>
                    <h1 className="mt-1 text-title font-bold tracking-tight">어떻게<br />불러드릴까요?</h1>
                </div>
                <Image src="/fuelly-logo.png" width={192} height={192} alt="" priority className="size-20 shrink-0 object-contain min-[375px]:size-24" />
            </header>

            <div className="space-y-4 mb-6">

                <div className="space-y-2">
                    <label className="text-sm font-semibold ml-1">사용할 이름</label>
                    <div className="relative group">
                        <Input
                            type="text"
                            placeholder="근육왕"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                                setEmailValid(null)
                            }}
                            className="bg-card pr-28"
                            required
                        />
                        <Button
                            onClick={handleEmailCheckClick}
                            disabled={!email || isChecking}
                            size="sm"
                            variant="secondary"
                            className="absolute right-1.5 top-1/2 -translate-y-1/2"
                        >
                            {isChecking ? <Loader2 className="size-4 animate-spin" /> : '중복 확인'}
                        </Button>
                    </div>
                    {emailValid !== null && (
                        <div className={`flex items-center gap-1.5 ml-1 text-sm font-semibold ${emailValid ? 'text-primary-text' : 'text-destructive'}`}>
                            {emailValid ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
                            {emailValid ? '사용 가능한 이름입니다' : '이미 사용 중인 이름입니다'}
                        </div>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold ml-1">비밀번호</label>
                    <Input
                        type="password"
                        placeholder="비밀번호를 입력하세요"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-card"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold ml-1">비밀번호 확인</label>
                    <Input
                        type="password"
                        placeholder="비밀번호를 한 번 더 입력하세요"
                        value={checkPassword}
                        onChange={(e) => setCheckPassword(e.target.value)}
                        aria-invalid={passwordMatched === false}
                        className="bg-card"
                        required
                    />
                    {passwordMatched === false && (
                        <div className="flex items-center gap-1.5 ml-1 text-sm font-semibold text-destructive">
                            <XCircle className="size-4" />
                            비밀번호가 일치하지 않습니다
                        </div>
                    )}
                </div>
            </div>

            <Button
                onClick={handleRegisterClick}
                className="w-full"
            >
                시작하기
            </Button>

            <p className="mt-4 flex items-center justify-center text-muted-foreground">
                이미 계정이 있으신가요?
                <a href="/login" className="flex min-h-11 items-center px-2 font-bold text-primary-text">
                    로그인
                </a>
            </p>
        </div>
    )
}

export default SignUpPage
