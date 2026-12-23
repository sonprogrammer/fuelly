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
                <p className="mb-2 text-xs font-medium text-muted-foreground">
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
                                className={`cursor-pointer rounded-full border px-3 py-2 text-xs font-medium transition ${selected
                                        ? 'border-primary bg-secondary text-primary-text'
                                        : 'border-border bg-background text-muted-foreground hover:border-border hover:text-foreground'
                                    }`}
                            >
                                {item}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="mt-5">
                <p className="mb-2 text-xs font-medium text-muted-foreground">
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
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                        선택한 항목
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {values.map(item => (
                            <div
                                key={item}
                                className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-2 text-xs font-medium text-foreground"
                            >
                                <span>{item}</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemove(item)}
                                    className="cursor-pointer text-muted-foreground transition hover:text-foreground"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}