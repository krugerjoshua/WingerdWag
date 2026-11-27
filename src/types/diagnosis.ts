export type Severity = 'low' | 'medium' | 'high' | 'unclear'

export type ConditionCategory =
    | 'fungal'
    | 'bacterial'
    | 'viral'
    | 'pest'
    | 'nutrient_deficiency'
    | 'environmental'
    | 'unclear'

export type Source = 'ai' | 'curated'

export interface DetectedCondition {
    name: string
    category: ConditionCategory
    severity: Severity
    symptoms: string[] // what the model observed in the photo
}

export interface ActionStep {
    order: number
    text: string
    source: Source
}

export interface Treatment {
    condition: string
    activeIngredient: string
    registeredProduct: string
    applicationGuidance: string
    lastReviewed: string // ISO date
    reviewer: string
    source: 'curated' // never 'ai'
}

export interface Diagnosis {
    id: string
    createdAt: string // ISO date
    isGrapevine: boolean
    conditions: DetectedCondition[]
    actionSteps: ActionStep[]
    precautions: string[]
    treatments: Treatment[] // empty until a curated table exists
}

export type ErrorCode =
    | 'INVALID_IMAGE'
    | 'RATE_LIMITED'
    | 'UPSTREAM_UNAVAILABLE'
    | 'BAD_MODEL_OUTPUT'
    | 'NETWORK'

export interface ApiError {
    code: ErrorCode
    message: string // short, plain language, safe to show
}

export type DiagnosisResult =
    | { ok: true; data: Diagnosis }
    | { ok: false; error: ApiError }