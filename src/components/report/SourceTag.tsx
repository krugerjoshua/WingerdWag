import type { Source } from "../../types/diagnosis";

export function SourceTag({ source }: { source: Source }) {
    if (source === "curated") {
        return (
            <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-900">
                Verified
            </span>
        );
    }
    return (
        <span className="rounded bg-stone-200 px-2 py-0.5 text-xs font-semibold text-stone-700">
            AI-suggested
        </span>
    );
}
