import { ERROR_MESSAGES } from '../content/errorMessages'
import type { DiagnosisService } from './diagnosisService'
import type { DetectedCondition, Diagnosis, DiagnosisResult, ErrorCode } from '../types/diagnosis'

function isErrorCode(value: string): value is ErrorCode {
  return Object.hasOwn(ERROR_MESSAGES, value)
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const abort = () => reject(new DOMException('Aborted', 'AbortError'))
    if (signal?.aborted) return abort()
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        abort()
      },
      { once: true },
    )
  })
}

function sampleDiagnosis(isGrapevine: boolean): Diagnosis {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    isGrapevine,
    conditions: isGrapevine
      ? [
          {
            name: 'Powdery mildew',
            category: 'fungal',
            severity: 'medium',
            symptoms: ['White powdery coating on the upper leaf surface'],
          },
        ]
      : [],
    actionSteps: isGrapevine
      ? [
          { order: 1, text: 'Remove and bin heavily affected leaves.', source: 'ai' },
          { order: 2, text: 'Open the canopy to improve airflow.', source: 'ai' },
        ]
      : [],
    precautions: ['Wear gloves when handling affected material.'],
    // Obviously fake on purpose: the UI shows reviewer and date, so this can't pass for real guidance.
    treatments: isGrapevine
      ? [
          {
            condition: 'Powdery mildew',
            activeIngredient: 'EXAMPLE ONLY',
            registeredProduct: 'EXAMPLE ONLY',
            applicationGuidance: 'Mock data. Not real guidance.',
            lastReviewed: '1970-01-01',
            reviewer: 'MOCK DATA',
            source: 'curated',
          },
        ]
      : [],
  }
}

export const mockDiagnosisService: DiagnosisService = {
  async diagnose(_image, signal): Promise<DiagnosisResult> {
    await sleep(1500, signal)

    const scenario = new URLSearchParams(window.location.search).get('mock')

    if (scenario && isErrorCode(scenario)) {
      return { ok: false, error: { code: scenario, message: ERROR_MESSAGES[scenario] } }
    }
    const base = sampleDiagnosis(scenario !== 'notgrape')

    if (scenario === 'nocondition') {
      return {
        ok: true,
        data: { ...base, conditions: [], actionSteps: [], precautions: [], treatments: [] },
      }
    }
    if (scenario === 'unclear') {
      return {
        ok: true,
        data: {
          ...base,
          conditions: base.conditions.map(
            (c): DetectedCondition => ({ ...c, category: 'unclear', severity: 'unclear' }),
          ),
          treatments: [],
        },
      }
    }
    return { ok: true, data: base }
  },
}