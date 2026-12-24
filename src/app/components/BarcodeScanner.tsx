'use client'

import { X } from 'lucide-react'
import { useEffect, useEffectEvent, useRef, useState } from 'react'

interface Props {
    onDetect: (code: string) => void
    onManual: () => void
    onClose: () => void
}

// 바코드를 읽는 코드는 카메라를 켤 때만 내려받는다
const loadReader = async () => {
    const { prepareZXingModule, readBarcodes } = await import('zxing-wasm/reader')
    const wasmUrl = new URL('zxing-wasm/reader/zxing_reader.wasm', import.meta.url).href
    await prepareZXingModule({ overrides: { locateFile: () => wasmUrl }, fireImmediately: true })
    return readBarcodes
}

export default function BarcodeScanner({ onDetect, onManual, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const [error, setError] = useState<'denied' | 'failed' | null>(null)

    const detect = useEffectEvent((code: string) => onDetect(code))

    useEffect(() => {
        const dialog = dialogRef.current!
        const video = videoRef.current!
        let stopped = false
        let stream: MediaStream | undefined

        const scan = async () => {
            const [camera, readBarcodes] = await Promise.all([
                navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
                }).then(camera => {
                    stream = camera
                    // 권한을 묻는 동안 창을 닫았으면 바로 끈다
                    if (stopped) camera.getTracks().forEach(track => track.stop())
                    return camera
                }),
                loadReader()
            ])
            if (stopped) return

            video.srcObject = camera
            await video.play()

            const canvas = document.createElement('canvas')
            const context = canvas.getContext('2d', { willReadFrequently: true })!

            while (!stopped) {
                if (video.videoWidth) {
                    canvas.width = video.videoWidth
                    canvas.height = video.videoHeight
                    context.drawImage(video, 0, 0)

                    const [barcode] = await readBarcodes(
                        context.getImageData(0, 0, canvas.width, canvas.height),
                        { formats: ['EAN13', 'EAN8', 'UPCA'], maxNumberOfSymbols: 1 }
                    )
                    if (stopped) return
                    if (barcode) {
                        // 미국 제품의 12자리 바코드는 앞에 0을 붙이면 13자리와 같다
                        detect(barcode.text.length === 12 ? `0${barcode.text}` : barcode.text)
                        return
                    }
                }
                await new Promise(resolve => setTimeout(resolve, 100))
            }
        }

        dialog.showModal()
        scan().catch(err => {
            if (stopped) return
            console.error('바코드 카메라 오류', err)
            setError(err instanceof DOMException && err.name === 'NotAllowedError' ? 'denied' : 'failed')
        })

        return () => {
            stopped = true
            stream?.getTracks().forEach(track => track.stop())
            dialog.close()
        }
    }, [])

    return (
        <dialog
            ref={dialogRef}
            aria-label="바코드로 음식 찾기"
            data-vaul-no-drag
            onCancel={(e) => {
                e.preventDefault()
                onClose()
            }}
            className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black p-0 text-white"
        >
            <video ref={videoRef} muted playsInline className="absolute inset-0 size-full object-cover" />

            {!error && (
                <div className="absolute left-1/2 top-[44%] h-48 w-[80%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-[26px] shadow-[0_0_0_100vmax_rgb(0_0_0/0.5)]">
                    <i className="absolute -left-1 -top-1 size-11 rounded-tl-[28px] border-l-[5px] border-t-[5px] border-[#5bd693]" />
                    <i className="absolute -right-1 -top-1 size-11 rounded-tr-[28px] border-r-[5px] border-t-[5px] border-[#5bd693]" />
                    <i className="absolute -bottom-1 -left-1 size-11 rounded-bl-[28px] border-b-[5px] border-l-[5px] border-[#5bd693]" />
                    <i className="absolute -bottom-1 -right-1 size-11 rounded-br-[28px] border-b-[5px] border-r-[5px] border-[#5bd693]" />
                </div>
            )}

            <button
                type="button"
                aria-label="닫기"
                onClick={onClose}
                className="absolute right-4 top-[calc(16px+env(safe-area-inset-top))] grid size-12 place-items-center rounded-full bg-black/45"
            >
                <X aria-hidden="true" className="size-6" />
            </button>

            <div className="absolute inset-x-5 bottom-[calc(40px+env(safe-area-inset-bottom))] text-center" role="status">
                <h2 className="text-2xl font-bold tracking-tight">
                    {error === 'denied' ? '카메라를 쓸 수 없어요' : error ? '카메라를 켜지 못했어요' : '바코드를 비춰 주세요'}
                </h2>
                <p className="mt-1 text-white/90">
                    {error === 'denied' ? '휴대폰 설정에서 카메라를 허용해 주세요' : error ? '잠시 뒤 다시 시도해 주세요' : '누르지 않아도 저절로 인식해요'}
                </p>
                <button
                    type="button"
                    onClick={onManual}
                    className="mt-6 min-h-12 rounded-full bg-white/20 px-6 font-semibold"
                >
                    직접 입력하기
                </button>
            </div>
        </dialog>
    )
}
