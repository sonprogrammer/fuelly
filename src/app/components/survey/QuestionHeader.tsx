interface QuestionHeaderProps {
    title: string
    description: string
}

export function QuestionHeader({ title, description }: QuestionHeaderProps) {
    return (
        <div className="px-1">
            <h1 className="text-title font-bold tracking-tight">{title}</h1>
            <p className="mt-2 text-muted-foreground">{description}</p>
        </div>
    )
}
