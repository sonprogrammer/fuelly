'use client'

import { useState } from 'react';
import AiMenu from './AiMenu'
import AddNomalMenu from './AddNomalMenu'
import { ClipboardList, Sparkles } from 'lucide-react';

export default function AddMenu() {
    const [choice, setChoice] = useState<'manual' | 'ai' >('manual');

    
    return (
        <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
            <div className="mb-6 flex rounded-control bg-muted p-1">
                <button
                    onClick={() => setChoice('manual')}
                    aria-pressed={choice === 'manual'}
                    className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[14px] font-semibold transition-colors
                    ${choice === 'manual'
                        ? 'bg-card text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                    <ClipboardList className="size-5" />
                    직접 추가
                </button>
                <button
                    onClick={() => setChoice('ai')}
                    aria-pressed={choice === 'ai'}
                    className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[14px] font-semibold transition-colors
                    ${choice === 'ai'
                        ? 'bg-card text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                    <Sparkles className="size-5" />
                    AI 추천
                </button>
            </div>
            {choice === 'manual' ? <AddNomalMenu /> : <AiMenu />}
        </section>

    )
}
