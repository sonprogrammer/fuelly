import { aiSearchAnswerSchema } from "@/schemas/ai/aiSearch/aiSearchRes"
import { z } from "zod"

export type AiSearchAnswer = z.infer<typeof aiSearchAnswerSchema>

export function isValidAiSearchRes(data: unknown): data is AiSearchAnswer {
      return aiSearchAnswerSchema.safeParse(data).success

}