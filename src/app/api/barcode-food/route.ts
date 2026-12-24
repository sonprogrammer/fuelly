import { findBarcodeFood } from '@/lib/find-barcode-food'
import dbConnect from '@/lib/mongoose'
import { userInfoFromToken } from '@/lib/userInfoFromToken'
import BarcodeFoodModel from '@/models/barcodeFoodModel'
import MyBarcodeFoodModel from '@/models/myBarcodeFoodModel'
import { BarcodeFoodRes, barcodeFoodResSchema, barcodeSchema, myBarcodeFoodReqSchema } from '@/schemas/food/barcodeFood'
import { NextRequest, NextResponse } from 'next/server'

const respond = (res: Partial<BarcodeFoodRes>) =>
    NextResponse.json(barcodeFoodResSchema.parse({ food: null, name: null, mine: null, ...res }))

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

        const [mine, saved] = await Promise.all([
            MyBarcodeFoodModel.findById(`${userInfo.objectId}:${code.data}`).lean(),
            BarcodeFoodModel.findById(code.data).lean()
        ])
        if (mine) return respond({ mine })
        if (saved) return respond({ food: saved })

        const { food, name } = await findBarcodeFood(code.data)
        if (food) {
            await BarcodeFoodModel.updateOne({ _id: code.data }, food, { upsert: true })
        }
        return respond({ food, name })
    } catch (err) {
        console.error('barcode-food error', err)
        return NextResponse.json({ message: '지금은 제품을 찾을 수 없습니다' }, { status: 503 })
    }
}

// 자료에 없는 제품에 직접 적은 값을 기억해 둔다
export async function PUT(req: NextRequest) {
    const userInfo = await userInfoFromToken(req)
    if (!userInfo) {
        return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
    }

    try {
        const body = myBarcodeFoodReqSchema.safeParse(await req.json())
        if (!body.success) {
            return NextResponse.json({ message: body.error.issues[0].message }, { status: 400 })
        }

        const { code, ...food } = body.data

        await dbConnect()
        await MyBarcodeFoodModel.updateOne({ _id: `${userInfo.objectId}:${code}` }, food, { upsert: true })
        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('barcode-food error', err)
        return NextResponse.json({ message: '저장하지 못했습니다' }, { status: 500 })
    }
}
