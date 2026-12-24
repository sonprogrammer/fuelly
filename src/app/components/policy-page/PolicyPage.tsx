'use client'

import { PolicyPageProps } from "@/app/components/policy-page/types";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function PolicyPage({ title, effectiveDate, sections }: PolicyPageProps) {
    const router = useRouter()

    return (
        <main className="mx-auto w-full max-w-[680px] px-5 pb-[max(40px,env(safe-area-inset-bottom))] pt-5 lg:pt-9">
            <button
                type="button"
                onClick={() => router.back()}
                className="-ml-2.5 flex min-h-11 cursor-pointer items-center gap-1 rounded-full pl-1.5 pr-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
                <ChevronLeft className="size-5" />
                뒤로가기
            </button>

            <header className="mb-5 mt-2 px-1">
                <h1 className="text-title font-bold tracking-tight">{title}</h1>
                {effectiveDate && (
                    <p className="mt-1 text-sm text-muted-foreground">
                        시행일: {effectiveDate}
                    </p>
                )}
            </header>

            <div className="space-y-8 rounded-card bg-card p-5 shadow-card lg:p-7">
                {sections.map((section) => (
                    <section key={section.title} className="space-y-2">
                        <h2 className="text-[17px] font-bold">
                            {section.title}
                        </h2>

                        <div className="space-y-3 leading-relaxed">
                            {section.content.map((content, index) => (
                                <p key={index}>{content}</p>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    )
}
