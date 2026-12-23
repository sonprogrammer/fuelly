'use client'

import { Button } from "@/components/ui/button"
import { Food } from '@/types/food'
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, Trash2 } from 'lucide-react';

interface DeleteConfimModalProps {
    food: Food;
    open: boolean;
    onClose: () => void
    onConfirm: (food: Food) => void
    deleting: boolean
}


export function DeleteConfimModal({ food, open, onClose, onConfirm, deleting }: DeleteConfimModalProps) {

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose()
    }
    
    return (
        <AnimatePresence>
        {open && (
            <div
                onClick={handleOverlayClick}
                className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="bg-card rounded-sheet p-6 shadow-2xl w-full max-w-[360px]"
                >
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-destructive/10 rounded-full">
                            <Trash2 className="w-6 h-6 text-destructive" />
                        </div>
                    </div>
                    <div className="text-center mb-6">
                        <h2 className="text-xl font-bold mb-1">음식 삭제</h2>
                        <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">{`"${food.name}"`}</span>을(를) 삭제할까요?
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">이 작업은 되돌릴 수 없습니다.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            onClick={onClose}
                            variant="neutral"
                            className="flex-1"
                        >
                            취소
                        </Button>
                        <Button
                            onClick={() => onConfirm(food)}
                            disabled={deleting}
                            variant="destructive"
                            className="flex-1"
                        >
                            {deleting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    삭제 중...
                                </>
                            ) : '삭제하기'}
                        </Button>
                    </div>
                </motion.div>
            </div>
        )}
    </AnimatePresence>
    )
}