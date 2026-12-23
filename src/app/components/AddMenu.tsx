'use client'

import { useState } from 'react';
import AiMenu from './AiMenu'
import AddNomalMenu from './AddNomalMenu'
import { ClipboardList, Sparkles } from 'lucide-react';

export default function AddMenu() {
    const [choice, setChoice] = useState<'manual' | 'ai' >('manual');

    
    return (
        <div className="rounded-card bg-card overflow-hidden">
        <div className="flex border-b border-border">
            <button
                onClick={() => setChoice('manual')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors
                    ${choice === 'manual'
                        ? 'text-primary-text border-b-2 border-primary bg-secondary'
                        : 'text-muted-foreground hover:text-muted-foreground'
                    }`}
            >
                <ClipboardList className="w-4 h-4" />
                직접 추가
            </button>
            <button
                onClick={() => setChoice('ai')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors
                    ${choice === 'ai'
                        ? 'text-primary-text border-b-2 border-primary bg-secondary'
                        : 'text-muted-foreground hover:text-muted-foreground'
                    }`}
            >
                <Sparkles className="w-4 h-4" />
                AI 추천
            </button>
        </div>
        <div className="p-5">
            {choice === 'manual' ? <AddNomalMenu /> : <AiMenu />}
        </div>
    </div>
 
    )
}