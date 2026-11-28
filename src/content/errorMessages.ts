import type { ErrorCode } from '../types/diagnosis'

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
    INVALID_IMAGE: "We couldn't use that photo. Please try another one.",
    RATE_LIMITED: "You've reached today's limit. Please try again later.",
    UPSTREAM_UNAVAILABLE: 'The diagnosis service is having trouble. Please try again soon.',
    BAD_MODEL_OUTPUT: "We couldn't produce a reliable result. Please try again.",
    NETWORK: "We can't reach the service. Check your connection and try again.",
}

export const RETRYABLE: ReadonlySet<ErrorCode> = new Set<ErrorCode>([
    'NETWORK',
    'UPSTREAM_UNAVAILABLE',
    'BAD_MODEL_OUTPUT',
])