import { findBarcodeFood } from '@/lib/find-barcode-food'
import dbConnect from '@/lib/mongoose'
import { userInfoFromToken } from '@/lib/userInfoFromToken'
import BarcodeFoodModel from '@/models/barcodeFoodModel'
import { barcodeFoodResSchema, barcodeSchema } from '@/schemas/food/barcodeFood'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
    const userInfo = await userInfoFromToken(req)
    if (!userInfo) {
        return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
    }

    const code = barcodeSchema.safeParse(req.nextUrl.searchParams.get('code'))
    if (!code.success) {
        return NextResponse.json({ message: code.error.issues[0].message }, { status: 400 })
    }

    try {
        await dbConnect()

        const saved = await BarcodeFoodModel.findById(code.data).lean()
        if (saved) {
            return NextResponse.json(barcodeFoodResSchema.parse({ food: saved }))
        }

        const food = await findBarcodeFood(code.data)
        if (food) {
            await BarcodeFoodModel.updateOne({ _id: code.data }, food, { upsert: true })
        }
        return NextResponse.json({ food })
    } catch (err) {
        console.error('barcode-food error', err)
        return NextResponse.json({ message: '지금은 제품을 찾을 수 없습니다' }, { status: 503 })
    }
}
