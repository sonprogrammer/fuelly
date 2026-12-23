import { QuestionHeader } from "@/app/components/survey/QuestionHeader"

interface NumberQuestionProps {
    title: string
    description: string
    value: number | null
    unit: string
    placeholder: string
    onChange: (value: number | null) => void
}

export function NumberQuestion({ title, description, value, unit, placeholder, onChange }: NumberQuestionProps) {
    return (
        <div>
            <QuestionHeader title={title} description={description} />
            <div className="relative mt-8">
                <input
                    type="number"
                    inputMode="numeric"
                    value={value ?? ""}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
                    className="h-28 w-full rounded-card border-[3px] border-transparent bg-card px-16 text-center text-[56px] font-extrabold tracking-tight text-foreground shadow-card outline-none transition-colors placeholder:text-input focus:border-ring"
                    autoFocus
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xl font-bold text-muted-foreground">{unit}</span>
            </div>
        </div>
    )
}