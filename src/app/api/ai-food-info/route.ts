import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk"
import { userInfoFromToken } from "@/lib/userInfoFromToken";
import { foodNutritionSystemPrompt } from "@/lib/ai/prompts/foodNutritionInfo";
import { getAiLimitMessage, getAiWaitSeconds } from "@/lib/ai/limit-ai-requests";
import { groqOptions, requestWithRetry } from "@/lib/ai/requestWithRetry";
import { getBrandHint } from "@/lib/find-dish";
import { findOfficialFood } from "@/lib/find-official-food";
import { getAmountWeight, isGrams } from "@/lib/food-amount";
import { getWhole, toFoodInfo } from "@/lib/to-food-info";
import { foodNutritionResSchema } from "@/schemas/ai/foodNutrition/foodNutritionRes";
import { foodNutritionReqSchema } from "@/schemas/ai/foodNutrition/foodNutrionReq";

export async function POST(req: NextRequest) {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
        return NextResponse.json({ message: "AI 키확인" }, { status: 500 })
    }
    const groq = new Groq({ apiKey, ...groqOptions })


    const userInfo = await userInfoFromToken(req)

    if (!userInfo) {
        return NextResponse.json({ message: '로그인이 필요합니다.' }, { status: 401 })
    }

    const body: unknown = await req.json()

    const res = foodNutritionReqSchema.safeParse(body)

    if (!res.success) {
        return NextResponse.json({ message: res.error.issues[0].message ?? '요청 데이터가 올바르지 않습니다' })
    }

    const { foodName, amount } = res.data
    if (!foodName?.trim()) {
        return NextResponse.json(
            { error: '음식명을 입력해주세요.' },
            { status: 400 }
        )
    }

    const official = await findOfficialFood(foodName)
    // 전체 무게와 제공량을 모두 알면 AI에 묻지 않는다
    const whole = getWhole(official)
    if (whole && getAmountWeight(amount, { whole })) {
        return NextResponse.json(toFoodInfo(amount, official, null))
    }

    const waitSeconds = await getAiWaitSeconds(String(userInfo.objectId))
    if (waitSeconds) {
        // AI에 묻지 못해도 식약처 자료만으로 계산할 수 있으면 그 값을 준다
        const info = toFoodInfo(amount, official, null)
        return info
            ? NextResponse.json(info)
            : NextResponse.json({ message: getAiLimitMessage(waitSeconds) }, { status: 429 })
    }

    const brandHint = official ? null : getBrandHint(foodName)
    const uesrContext = [
        `분석할 음식명 : ${foodName}`,
        // g으로 적은 양은 그대로 계산하면 되므로 AI에 알리지 않는다
        amount && !isGrams(amount) && `제공량 : ${amount}`,
        whole && `전체 무게 : ${whole.weight}${official?.unit}`,
        brandHint && `이 가게의 대표 메뉴 : ${brandHint}`
    ].filter(Boolean).join('\n')

    try {
        const chatCompletion = await requestWithRetry(() => groq.chat.completions.create({
            messages: [
                { role: 'user', content: uesrContext },
                { role: 'system', content: foodNutritionSystemPrompt }
            ],
            model: 'openai/gpt-oss-120b',
            temperature: 0,
            response_format: {
                type: 'json_schema',
                json_schema: {
                    name: 'food_nutrition',
                    strict: true,
                    schema: {
                        type: 'object',
                        properties: {
                            isFood: {
                                type: 'boolean'
                            },
                            base: {
                                type: ['string', 'null'],
                                enum: ['g', 'ml', null]
                            },
                            calorie: {
                                type: ['number', 'null']
                            },
                            protein: {
                                type: ['number', 'null']
                            },
                            wholeWeight: {
                                type: ['number', 'null']
                            },
                            amount: {
                                type: ['string', 'null']
                            },
                            amountWeight: {
                                type: ['number', 'null']
                            }
                        },
                        required: ['isFood', 'base', 'calorie', 'protein', 'wholeWeight', 'amount', 'amountWeight'],
                        additionalProperties: false
                    }
                }
            }
        })
            , { retries: 1, timeoutMs: 10000 }
        )

        const rawContent = chatCompletion.choices[0].message.content

        if (!rawContent) {
            return NextResponse.json({ error: 'AI 응답이 비어있습니다.' }, { status: 500 })
        }

        let parsedData: unknown
        try {
            parsedData = JSON.parse(rawContent)
        } catch (error) {
            console.error('AI JSON 파싱 실패', error)
            return NextResponse.json({ error: 'AI 응답이 올바른 json 형식이 아닙니다' })
        }

        const res = foodNutritionResSchema.safeParse(parsedData)
        if (!res.success) {
            console.error('ai 영양정보 검증 실패', res.error.issues[0].message)
            return NextResponse.json({ message: 'ai 영양정보 실패' }, { status: 500 })
        }
        const data = res.data


        const info = toFoodInfo(amount, official, data.isFood ? data : null)
        if (!info) {
            return NextResponse.json({ error: '올바른 음식명을 입력해주세요.' }, { status: 400 })
        }

        return NextResponse.json(info)
    } catch (error) {
        console.error(error)
        // AI가 답하지 않아도 식약처 자료만으로 계산할 수 있으면 그 값을 준다
        const info = toFoodInfo(amount, official, null)
        if (info) return NextResponse.json(info)

        if (error instanceof Groq.APIError && error.status === 429) {
            return NextResponse.json(
                { message: 'AI 사용량 한도에 도달했습니다. 잠시 후 다시 시도해주세요.' },
                { status: 429 }
            )
        }
        return NextResponse.json({ error: 'AI 분석 실패' }, { status: 500 })
    }
}