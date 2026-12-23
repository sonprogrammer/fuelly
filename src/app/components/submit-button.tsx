import { Button } from '@/components/ui/button'

interface SubmitBtnProps{
    submit: () => void
    isDisabled: boolean
    isPending: boolean
    pendingText?: string
    defaultText?: string
    icon?: React.ReactNode
}

export function SubmitBtn({submit, isDisabled, isPending, pendingText='저장 중...', defaultText='저장', icon}: SubmitBtnProps) {
    return (
        <Button type="button" onClick={submit} disabled={isDisabled} className="mt-5 w-full">
            {icon && (
                <span className={isPending ? 'animate-pulse' : ''}>
                    {icon}
                </span>
            )}
            {isPending ? pendingText : defaultText}
        </Button>
    )
}
