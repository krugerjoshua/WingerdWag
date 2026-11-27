import { ERROR_MESSAGES } from '../content/errorMessages'
import type { DiagnosisService } from './diagnosisService'
import { mockDiagnosisService } from './mockDiagnosisService'

// Until the real backend exists, a production build must never show fake results.
const unavailableService: DiagnosisService = {
    async diagnose() {
        return {
            ok: false,
            error: { code: 'UPSTREAM_UNAVAILABLE', message: ERROR_MESSAGES.UPSTREAM_UNAVAILABLE },
        }
    },
}

export const diagnosisService: DiagnosisService = import.meta.env.DEV
    ? mockDiagnosisService
    : unavailableService