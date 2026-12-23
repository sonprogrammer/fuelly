import Image from 'next/image'

export default function Loading({description='사용자 정보를 불러오고 있습니다...'}: {description?: string}) {
  return (
    <div role="status" className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-4 bg-background">
      <Image src="/fuelly-logo.png" width={112} height={112} alt="" priority className="animate-bounce motion-reduce:animate-none" />
      <p className="text-sm font-semibold text-muted-foreground">{description}</p>
    </div>
  );
}
