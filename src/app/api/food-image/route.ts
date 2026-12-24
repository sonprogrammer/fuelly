import dbConnect from '@/lib/mongoose'
import { userInfoFromToken } from '@/lib/userInfoFromToken'
import FoodImageModel from '@/models/foodImageModel'
import { foodImageReqSchema, foodImagesResSchema } from '@/schemas/food/foodImage'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
    const userInfo = await userInfoFromToken(req)
    if (!userInfo) {
        return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
    }

    try {
        await dbConnect()
        const images = await FoodImageModel.find({ userId: userInfo.objectId }).lean()
        return NextResponse.json(foodImagesResSchema.parse({ images }))
    } catch (err) {
        console.error('food-image error', err)
        return NextResponse.json({ message: '그림을 불러오지 못했습니다' }, { status: 500 })
    }
}

export async function PUT(req: NextRequest) {
    const userInfo = await userInfoFromToken(req)
    if (!userInfo) {
        return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
    }

    try {
        const body = foodImageReqSchema.safeParse(await req.json())
        if (!body.success) {
            return NextResponse.json({ message: body.error.issues[0].message }, { status: 400 })
        }

        const { name, image } = body.data
        const userId = String(userInfo.objectId)
        const _id = `${userId}:${name}`

        await dbConnect()
        if (image) {
            await FoodImageModel.updateOne({ _id }, { userId, name, image }, { upsert: true })
        } else {
            await FoodImageModel.deleteOne({ _id })
        }
        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('food-image error', err)
        return NextResponse.json({ message: '그림을 바꾸지 못했습니다' }, { status: 500 })
    }
}
