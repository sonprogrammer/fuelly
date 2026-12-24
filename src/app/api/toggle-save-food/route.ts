import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongoose";
import savedModel from '@/models/savedModel'
import { userInfoFromToken } from "@/lib/userInfoFromToken"
import { toggleSaveReqSchema } from "@/schemas/food/toggleSaveFoodReq";
import foodModel from "@/models/foodModel";
import { getSavedFoodId } from "@/lib/saved-food-id";


export async function POST(req: NextRequest) {
    try {

        const userInfo = await userInfoFromToken(req)


        if (!userInfo?.objectId) {
            return NextResponse.json({ message: 'user token is not invalid' }, { status: 401 })
        }
        const body: unknown = await req.json()

        const res = toggleSaveReqSchema.safeParse(body)

        if (!res.success) {
            return NextResponse.json({ message: res.error.issues[0]?.message ?? '잘못된 음식정보입니다' }, { status: 400 })
        }

        const { foodId } = res.data

        await dbConnect()
        const isAlreadySaved = await savedModel.findOne({
            savedUser: userInfo.objectId,
            foodId
        })

        if (isAlreadySaved) {
            // 예전에 중복으로 저장된 것이 있으면 함께 지운다
            await savedModel.deleteMany({ savedUser: userInfo.objectId, foodId })
            return NextResponse.json({ message: '즐겨찾기 해제', isSaved: false }, { status: 200 })
        }


        const foodExists = await foodModel.exists({ _id: foodId })

        if (!foodExists) {
            return NextResponse.json(
                { message: '음식을 찾을 수 없습니다.' },
                { status: 404 }
            )
        }

        try {
            await savedModel.create({
                _id: getSavedFoodId(String(userInfo.objectId), foodId),
                savedUser: userInfo.objectId,
                foodId
            })
        } catch (err) {
            // 요청이 겹쳐 이미 저장된 경우(11000)는 저장된 것으로 본다
            if ((err as { code?: number }).code !== 11000) throw err
        }
        return NextResponse.json({ message: '즐겨찾기 추가', isSaved: true }, { status: 200 })



    } catch (err) {
        console.log('err', err)
        return NextResponse.json({ message: 'internal server error' }, { status: 500 })
    }
}