'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, X } from 'lucide-react'
import { useState } from 'react'

interface PreferenceChipEditorProps {
    description: string
    suggestions: readonly string[]
    values: string[]
    onChange: (values: string[]) => void
    placeholder: string
}

export function PreferenceChipEditor({ description, suggestions, values, onChange, placeholder }: PreferenceChipEditorProps) {
    const [input, setInput] = useState('')

    const handleToggleSuggestion = (value: string) => {
        if (values.includes(value)) {
            onChange(values.filter(item => item !== value))
            return
        }

        onChange([...values, value])
    }

    const handleAdd = () => {
        const value = input.trim()

        if (!value || values.includes(value)) return

        onChange([...values, value])
        setInput('')
    }

    const handleRemove = (value: string) => {
        onChange(values.filter(item => item !== value))
    }

    return (
        <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>

            <div className="mt-5">
                <p className="mb-2 text-sm font-semibold">
                    자주 선택하는 항목
                </p>

                <div className="flex flex-wrap gap-2">
                    {suggestions.map(item => {
                        const selected = values.includes(item)

                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() => handleToggleSuggestion(item)}
                                className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold transition ${selected
                                        ? 'bg-foreground text-card'
                                        : 'bg-background text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                {item}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="mt-5">
                <p className="mb-2 text-sm font-semibold">
                    직접 입력
                </p>

                <div className="flex gap-2">
                    <Input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => {
                            if (e.key === 'Enter') {
                                e.preventDefault()
                                handleAdd()
                            }
                        }}
                        placeholder={placeholder}
                        className="flex-1"
                    />

                    <Button
                        type="button"
                        onClick={handleAdd}
                        disabled={!input.trim() || values.includes(input.trim())}
                        className="w-14 px-0"
                    >
                        <Plus />
                    </Button>
                </div>
            </div>

            {values.length > 0 && (
                <div className="mt-5">
                    <p className="mb-2 text-sm font-semibold">
                        선택한 항목
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {values.map(item => (
                            <div
                                key={item}
                                className="flex min-h-11 items-center rounded-full bg-secondary pl-4 text-sm font-semibold text-secondary-foreground"
                            >
                                <span>{item}</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemove(item)}
                                    className="grid size-11 cursor-pointer place-items-center transition hover:text-foreground"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}