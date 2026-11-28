import type { ConditionCategory, Severity } from '../types/diagnosis'

// DRAFT wording. Needs legal review before public launch.
export const REPORT_NOTICE =
  'AI-assisted identification, not an expert diagnosis. Everything on this page is AI-generated unless marked "Verified". Confirm with a qualified adviser before acting.'

export const SEVERITY_LABELS: Record<Severity, string> = {
  low: 'Low severity',
  medium: 'Medium severity',
  high: 'High severity',
  unclear: 'Severity unclear',
}

export const CATEGORY_LABELS: Record<ConditionCategory, string> = {
  fungal: 'Fungal',
  bacterial: 'Bacterial',
  viral: 'Viral',
  pest: 'Pest',
  nutrient_deficiency: 'Nutrient deficiency',
  environmental: 'Environmental',
  unclear: 'Category unclear',
}