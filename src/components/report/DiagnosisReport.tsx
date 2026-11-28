import type { ReactNode } from "react";
import { CATEGORY_LABELS, REPORT_NOTICE } from "../../content/labels";
import type { Diagnosis } from "../../types/diagnosis";
import { SeverityBadge } from "./SeverityBadge";
import { SourceTag } from "./SourceTag";

function Section({
    id,
    title,
    children,
}: {
    id: string;
    title: string;
    children: ReactNode;
}) {
    return (
        <section aria-labelledby={id}>
            <h2 id={id} className="text-lg font-bold text-green-900">
                {title}
            </h2>
            <div className="mt-3">{children}</div>
        </section>
    );
}

export function DiagnosisReport({ diagnosis }: { diagnosis: Diagnosis }) {
    if (!diagnosis.isGrapevine) {
        return (
            <section className="w-full max-w-md rounded-lg bg-white p-4 shadow">
                <h2 className="text-lg font-bold text-green-900">
                    This doesn't look like a grapevine leaf
                </h2>
                <p className="mt-2 text-stone-700">
                    Please take a close, well-lit photo of a single vine leaf
                    and try again.
                </p>
            </section>
        );
    }

    // Copy before sorting: props must not be mutated.
    const steps = [...diagnosis.actionSteps].sort((a, b) => a.order - b.order);

    return (
        <article className="w-full max-w-md space-y-6">
            <p className="rounded border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900">
                {REPORT_NOTICE}
            </p>

            <Section id="conditions-heading" title="What we found">
                {diagnosis.conditions.length === 0 ? (
                    <p className="text-stone-700">
                        No specific problem was identified in this photo. This
                        does not mean the vine is healthy. If you are concerned,
                        ask a qualified adviser.
                    </p>
                ) : (
                    <ul className="space-y-4">
                        {diagnosis.conditions.map((c, i) => (
                            <li
                                key={`${c.name}-${i}`}
                                className="rounded-lg bg-white p-4 shadow"
                            >
                                <h3 className="font-semibold text-stone-900">
                                    {c.name}
                                </h3>
                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                    <SeverityBadge severity={c.severity} />
                                    <span className="text-sm text-stone-600">
                                        {CATEGORY_LABELS[c.category]}
                                    </span>
                                </div>
                                {c.severity === "unclear" && (
                                    <p className="mt-2 text-sm text-stone-700">
                                        The photo wasn't enough to judge how
                                        serious this is. Ask a qualified
                                        adviser.
                                    </p>
                                )}
                                {c.symptoms.length > 0 && (
                                    <>
                                        <p className="mt-3 text-sm font-semibold text-stone-800">
                                            Seen in the photo
                                        </p>
                                        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-stone-700">
                                            {c.symptoms.map((s, j) => (
                                                <li key={j}>{s}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </Section>

            {steps.length > 0 && (
                <Section id="steps-heading" title="What to do">
                    <ol className="space-y-3">
                        {steps.map((step) => (
                            <li
                                key={step.order}
                                className="rounded-lg bg-white p-3 shadow"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <p className="text-stone-800">
                                        {step.order}. {step.text}
                                    </p>
                                    <SourceTag source={step.source} />
                                </div>
                            </li>
                        ))}
                    </ol>
                </Section>
            )}

            {diagnosis.precautions.length > 0 && (
                <Section id="precautions-heading" title="Precautions">
                    <ul className="list-disc space-y-1 pl-5 text-stone-700">
                        {diagnosis.precautions.map((p, i) => (
                            <li key={i}>{p}</li>
                        ))}
                    </ul>
                </Section>
            )}

            <Section id="treatments-heading" title="Treatment guidance">
                {diagnosis.treatments.length === 0 ? (
                    <p className="text-stone-700">
                        No verified treatment guidance is available for this
                        result yet. Do not apply any product until you have
                        checked with a qualified adviser.
                    </p>
                ) : (
                    <ul className="space-y-3">
                        {diagnosis.treatments.map((t, i) => (
                            <li
                                key={`${t.condition}-${i}`}
                                className="rounded-lg bg-white p-4 shadow"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="font-semibold text-stone-900">
                                        {t.registeredProduct}
                                    </h3>
                                    <SourceTag source={t.source} />
                                </div>
                                <p className="mt-1 text-sm text-stone-600">
                                    For: {t.condition}
                                </p>
                                <p className="mt-1 text-sm text-stone-800">
                                    Active ingredient: {t.activeIngredient}
                                </p>
                                <p className="mt-2 text-sm text-stone-800">
                                    {t.applicationGuidance}
                                </p>
                                <p className="mt-2 text-xs text-stone-500">
                                    Reviewed {t.lastReviewed} by {t.reviewer}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </Section>
        </article>
    );
}
