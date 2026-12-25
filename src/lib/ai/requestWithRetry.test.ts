import Groq from "groq-sdk";
import { describe, expect, it, vi } from "vitest";

import { requestWithRetry } from './requestWithRetry'

describe('requestWithRetry', () => {
  it('첫 요청이 성공하면 바로 결과를 반환한다', async () => {
    const request = vi.fn().mockResolvedValue('success')

    const result = await requestWithRetry(request, {
      retries: 1,
      timeoutMs: 1000
    })

    expect(result).toBe('success')
    expect(request).toHaveBeenCalledTimes(1)
  })

  it('timeout이 발생하면 한 번 재시도한다', async () => {
    const request = vi.fn()
      .mockImplementationOnce(() => new Promise(resolve => setTimeout(() => resolve('late'), 100)))
      .mockResolvedValueOnce('success')

    const result = await requestWithRetry(request, {
      retries: 1,
      timeoutMs: 10
    })

    expect(result).toBe('success')
    expect(request).toHaveBeenCalledTimes(2)
  })

  it('형식이 깨진 답이면 한 번 재시도한다', async () => {
    const broken = new Groq.APIError(400, { error: { code: 'json_validate_failed' } }, undefined, undefined)
    const request = vi.fn().mockRejectedValueOnce(broken).mockResolvedValueOnce('success')

    expect(await requestWithRetry(request, { retries: 1, timeoutMs: 1000 })).toBe('success')
    expect(request).toHaveBeenCalledTimes(2)
  })

  it('금방 풀리는 한도는 기다렸다가 한 번 재시도한다', async () => {
    const limited = new Groq.APIError(429, undefined, 'rate limit', { 'retry-after': '0.05' })
    const request = vi.fn().mockRejectedValueOnce(limited).mockResolvedValueOnce('success')
    const start = Date.now()

    expect(await requestWithRetry(request, { retries: 1, timeoutMs: 1000 })).toBe('success')
    expect(Date.now() - start).toBeGreaterThanOrEqual(45)
    expect(request).toHaveBeenCalledTimes(2)
  })

  it('오래 기다려야 풀리는 한도는 다시 요청하지 않고 바로 throw한다', async () => {
    const limited = new Groq.APIError(429, undefined, 'rate limit', { 'retry-after': '800' })
    const request = vi.fn().mockRejectedValue(limited)

    await expect(requestWithRetry(request, { retries: 1, timeoutMs: 1000 })).rejects.toBe(limited)
    expect(request).toHaveBeenCalledTimes(1)
  })

  it('연결이 끊기면 한 번 재시도한다', async () => {
    const request = vi.fn().mockRejectedValueOnce(new Groq.APIConnectionError({})).mockResolvedValueOnce('success')

    expect(await requestWithRetry(request, { retries: 1, timeoutMs: 1000 })).toBe('success')
    expect(request).toHaveBeenCalledTimes(2)
  })

  it('재시도 대상이 아닌 에러는 즉시 throw한다', async () => {
    const request = vi.fn().mockRejectedValue(new Error('BAD_REQUEST'))

    await expect(
      requestWithRetry(request, {
        retries: 1,
        timeoutMs: 1000
      })
    ).rejects.toThrow('BAD_REQUEST')

    expect(request).toHaveBeenCalledTimes(1)
  })
})