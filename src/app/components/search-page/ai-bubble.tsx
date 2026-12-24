import Image from "next/image";

export function AiBubble({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex items-start gap-2">
            <Image src="/fuelly-expert-profile.webp" alt="" width={96} height={96} className="size-12 shrink-0 object-contain" />
            <div className="min-w-0 rounded-[22px] rounded-tl-md bg-card px-[18px] py-3.5 shadow-card">
                {children}
            </div>
        </div>
    )
}
