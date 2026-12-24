import { describe, expect, it } from 'vitest'
import { getRepeatedToastIds } from './repeated-toast'

const toast = (id: string, message: string, type: 'success' | 'error' = 'success', visible = true) => ({ id, message, type, visible })

describe('getRepeatedToastIds', () => {
    it('같은 알림이 세 번 뜨면 가장 새것만 남긴다', () => {
        expect(getRepeatedToastIds([toast('3', '추가'), toast('2', '추가'), toast('1', '추가')])).toEqual(['2', '1'])
    })

    it('내용이 다른 알림은 함께 보여 준다', () => {
        expect(getRepeatedToastIds([toast('2', '저장 실패', 'error'), toast('1', '추가')])).toEqual([])
    })

    it('글자가 같아도 성공과 실패는 다른 알림으로 본다', () => {
        expect(getRepeatedToastIds([toast('2', '삭제', 'error'), toast('1', '삭제')])).toEqual([])
    })

    it('이미 사라지고 있는 알림은 세지 않는다', () => {
        expect(getRepeatedToastIds([toast('2', '추가'), toast('1', '추가', 'success', false)])).toEqual([])
    })
})
