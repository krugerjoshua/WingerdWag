import { useState, type ReactNode } from "react";
import {
    DISCLAIMER_POINTS,
    DISCLAIMER_TITLE,
    DISCLAIMER_VERSION,
} from "../content/disclaimer";
import {
    hasAcceptedDisclaimer,
    saveDisclaimerAcceptance,
} from "../lib/disclaimerStorage";

export function DisclaimerGate({ children }: { children: ReactNode }) {
    const [accepted, setAccepted] = useState(() =>
        hasAcceptedDisclaimer(DISCLAIMER_VERSION),
    );
    const [checked, setChecked] = useState(false);

    if (accepted) return <>{children}</>;

    function handleContinue() {
        saveDisclaimerAcceptance(DISCLAIMER_VERSION);
        setAccepted(true);
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="disclaimer-title"
            className="flex min-h-screen items-center justify-center bg-stone-100 p-4"
        >
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow">
                <h1
                    id="disclaimer-title"
                    className="text-xl font-bold text-green-900"
                >
                    {DISCLAIMER_TITLE}
                </h1>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700">
                    {DISCLAIMER_POINTS.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>

                <label className="mt-6 flex items-start gap-3 text-stone-800">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => setChecked(e.target.checked)}
                        className="mt-1 h-5 w-5"
                    />
                    <span>
                        I understand this is not a replacement for expert
                        advice.
                    </span>
                </label>

                <button
                    type="button"
                    onClick={handleContinue}
                    disabled={!checked}
                    className="mt-6 w-full rounded bg-green-800 px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
