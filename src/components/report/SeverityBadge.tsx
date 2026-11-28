import { SEVERITY_LABELS } from "../../content/labels";
import type { Severity } from "../../types/diagnosis";

// Full class strings on purpose: Tailwind finds classes by scanning source text,
// so names built with string concatenation would never be generated.
const STYLES: Record<Severity, string> = {
    low: "border-yellow-400 bg-yellow-100 text-yellow-900",
    medium: "border-orange-400 bg-orange-100 text-orange-900",
    high: "border-red-400 bg-red-100 text-red-900",
    unclear: "border-dashed border-stone-400 bg-stone-100 text-stone-800",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
    return (
        <span
            className={`inline-block rounded border px-2 py-0.5 text-sm font-semibold ${STYLES[severity]}`}
        >
            {SEVERITY_LABELS[severity]}
        </span>
    );
}
