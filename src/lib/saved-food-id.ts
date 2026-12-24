import { createHash } from 'node:crypto'

// 즐겨찾기 문서의 _id를 사용자와 음식으로 정한다. 요청이 겹쳐도 같은 음식은 한 번만 저장된다.
export function getSavedFoodId(userId: string, foodId: string) {
    return createHash('sha256').update(`${userId}:${foodId}`).digest('hex').slice(0, 24)
}
