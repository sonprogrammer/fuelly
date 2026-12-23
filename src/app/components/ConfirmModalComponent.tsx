
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion";
interface ModalProps {
    title: string,
    content: string
    onConfirm: () => void
    onClose: () => void
    isPending?: boolean
}

export function ConfirmModalComponent({ title, content, onConfirm, onClose, isPending }: ModalProps) {

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{
                    duration: 0.25,
                    ease: [0.22, 1, 0.36, 1]
                }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-[90%] max-w-[400px] rounded-sheet bg-card p-6 shadow-2xl"
            >
                <h1 className="text-xl font-bold">
                    {title}
                </h1>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {content}
                </p>

                <div className="mt-6 flex gap-2">
                    <Button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        variant="neutral"
                        className="flex-1"
                    >
                        취소
                    </Button>

                    <Button
                        type="button"
                        onClick={onConfirm}
                        disabled={isPending}
                        variant="destructive"
                        className="flex-1"
                    >
                        {isPending ? '초기화 중...' : '초기화'}
                    </Button>
                </div>
            </motion.div>
        </div>
    )
}