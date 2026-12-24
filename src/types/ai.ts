export type RecommendMealCategory = 'all' | 'delivery' | 'convenience' | 'home'

export interface AiRecommendFood{
    remain:{
        calorie: number
        protein: number
    },
    category: RecommendMealCategory
}

export interface AiRecommendResult{
    meals: {
        name: string
        calorie: number
        protein: number
        amount: string
        reason?: string
    }[]
}

export interface AiRecommendResultFood{
        name: string
        calorie: number
        protein: number
        amount: string
        reason?: string
}

export interface CreateFoodFromAi {
    name: string
    calorie: number
    protein: number
    unit: string
  }

export interface AiPreference {
  allergies: string[]
  dislikedFoods: string[]
  preferredFoods: string[]
  customRequest: string
}

export interface AiFood {
    name: string
    calorie: number
    protein: number
    unit: string
    source?: string | null
}

export interface AiSearchRes {
    description: string
    foods: AiFood[]
}

export interface AiSearchHistory{
    _id: string
    prompt: string
    answer: AiSearchRes
    createdAt: string
}