
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion";
import Image from "next/image";

interface ModalProps {
    title: string,
    content: string
    image: string
    confirmLabel: string
    pendingLabel: string
    variant?: "default" | "destructive"
    onConfirm: () => void
    onClose: () => void
    isPending?: boolean
}

export function ConfirmModalComponent({ title, content, image, confirmLabel, pendingLabel, variant = "destructive", onConfirm, onClose, isPending }: ModalProps) {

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
                className="relative w-[90%] max-w-[400px] rounded-sheet bg-card p-6 text-center text-foreground shadow-2xl"
            >
                <Image src={image} alt="" width={256} height={256} className="mx-auto mb-3 size-32 object-contain" />

                <h1 className="text-xl font-bold tracking-tight">
                    {title}
                </h1>

                <p className="mt-1.5 text-muted-foreground">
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
                        variant={variant}
                        className="flex-1"
                    >
                        {isPending ? pendingLabel : confirmLabel}
                    </Button>
                </div>
            </motion.div>
        </div>
    )
}