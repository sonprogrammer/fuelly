import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongoose"
import { userInfoFromToken } from "@/lib/userInfoFromToken"
import PushSubscriptionModel from "@/models/pushSubscriptionModel"
import { pushEndpointSchema, pushSubscriptionReqSchema } from "@/schemas/push/pushSubscriptionReq"

// 이 기기의 알림이 지금 로그인한 사용자에게 켜져 있는지 확인
export async function GET(req: NextRequest) {
    try {
        const userInfo = await userInfoFromToken(req)
        if (!userInfo?.objectId) {
            return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
        }

        const res = pushEndpointSchema.safeParse(req.nextUrl.searchParams.get('endpoint'))
        if (!res.success) {
            return NextResponse.json({ message: res.error.issues[0].message }, { status: 400 })
        }

        await dbConnect()
        const exists = await PushSubscriptionModel.exists({ userId: userInfo.objectId, endpoint: res.data })

        return NextResponse.json({ subscribed: !!exists }, { status: 200 })
    } catch (err) {
        console.error('알림 상태 확인 실패', err)
        return NextResponse.json({ message: 'internal server error' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const userInfo = await userInfoFromToken(req)
        if (!userInfo?.objectId) {
            return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
        }

        const res = pushSubscriptionReqSchema.safeParse(await req.json())
        if (!res.success) {
            return NextResponse.json({ message: res.error.issues[0].message }, { status: 400 })
        }

        const { endpoint, keys } = res.data

        await dbConnect()
        // 같은 기기에서 다른 계정으로 켜면 새 계정의 기기로 바뀐다
        await PushSubscriptionModel.updateOne({ endpoint }, { userId: userInfo.objectId, keys }, { upsert: true })

        return NextResponse.json({ message: 'success' }, { status: 200 })
    } catch (err) {
        console.error('알림 켜기 실패', err)
        return NextResponse.json({ message: 'internal server error' }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const userInfo = await userInfoFromToken(req)
        if (!userInfo?.objectId) {
            return NextResponse.json({ message: '로그인이 필요합니다' }, { status: 401 })
        }

        const body: unknown = await req.json()
        const res = pushSubscriptionReqSchema.pick({ endpoint: true }).safeParse(body)
        if (!res.success) {
            return NextResponse.json({ message: res.error.issues[0].message }, { status: 400 })
        }

        await dbConnect()
        await PushSubscriptionModel.deleteOne({ userId: userInfo.objectId, endpoint: res.data.endpoint })

        return NextResponse.json({ message: 'success' }, { status: 200 })
    } catch (err) {
        console.error('알림 끄기 실패', err)
        return NextResponse.json({ message: 'internal server error' }, { status: 500 })
    }
}
