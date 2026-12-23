import Image from 'next/image'


export function KakaoLoginFallback() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-5 text-center">
      <Image src="/fuelly-logo.png" width={224} height={224} alt="" priority className="size-28 animate-bounce object-contain motion-reduce:animate-none" />
      <h1 className="mt-4 text-title font-bold tracking-tight">
        로그인하고 있어요
      </h1>
      <p className="mt-1 text-muted-foreground">
        잠시만 기다려주세요
      </p>
    </div>
  )
}
