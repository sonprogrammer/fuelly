import { LoaderCircle } from 'lucide-react'


export function KakaoLoginFallback() {
  return (
    <div className="h-full bg-background flex items-center justify-center px-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 mb-6 rounded-2xl bg-secondary border border-transparent flex items-center justify-center">
          <LoaderCircle className="w-6 h-6 text-primary-text animate-spin" />
        </div>
        <p className="text-xs font-medium tracking-widest text-primary-text uppercase mb-3">
          Fuelly
        </p>
        <h1 className="text-xl font-semibold text-foreground mb-2 animate-pulse">
          로그인하고 있어요
        </h1>
        <p className="text-sm text-muted-foreground">
          잠시만 기다려주세요
        </p>
      </div>
    </div>
  )
}