import type { PreparedImage } from '../lib/imagePrep'
import type { DiagnosisResult } from '../types/diagnosis'

export interface DiagnosisService {
  // Resolves with a result for expected outcomes (success or API error).
  // Rejects only with an AbortError if the signal is aborted.
  diagnose(image: PreparedImage, signal?: AbortSignal): Promise<DiagnosisResult>
}