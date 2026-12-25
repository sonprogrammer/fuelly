import Groq from "groq-sdk";

interface RetryOptions {
  retries?: number;
  timeoutMs?: number
}

// Groq 라이브러리도 따로 2번 더 요청해서 한 번 누르면 최대 6번까지 나간다. 다시 요청하는 일은 requestWithRetry만 한다.
export const groqOptions = { maxRetries: 0, timeout: 10000 }

const MAX_WAIT_SECONDS = 8

// 다시 요청하기 전에 기다릴 시간(초). 다시 요청하지 않을 오류면 null
function getRetryDelay(err: unknown) {
  if (err instanceof Error && err.message === 'ai time out') return 0
  if (err instanceof Groq.APIConnectionError) return 0

  if (err instanceof Groq.APIError) {
    if (err.status === 429) {
      // 금방 풀리는 한도만 기다린다. 오래 걸리면 바로 한도 알림을 띄운다
      const seconds = Number(err.headers?.['retry-after'])
      return seconds <= MAX_WAIT_SECONDS ? seconds : null
    }
    // 가끔 형식이 깨진 답(json_validate_failed)이 오는데, 다시 물으면 대부분 제대로 온다
    if ((err.status >= 500 && err.status <= 504) || err.message.includes('json_validate_failed')) return 0
  }
  return null
}

export async function requestWithRetry<T>(request: () => Promise<T>, options: RetryOptions = {}): Promise<T> {
  const { retries = 1, timeoutMs = 10000 } = options

  let lastError: unknown

  for (let attempt = 0; attempt <= retries; attempt++) {

    try {
      return await Promise.race([
        request(),
        new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error('ai time out')), timeoutMs)
        })
      ])
    } catch (error) {
      lastError = error
      const delay = getRetryDelay(error)
      if(delay === null) throw error

      if (attempt === retries) throw error
      if (delay > 0) await new Promise(resolve => setTimeout(resolve, delay * 1000))
    }
  }

  throw lastError
}