import type { ApiError } from "../types/diagnosis";

interface Props {
    error: ApiError;
    canRetry: boolean;
    onRetry: () => void;
    onStartOver: () => void;
}

export function ErrorView({ error, canRetry, onRetry, onStartOver }: Props) {
    return (
        <div
            role="alert"
            className="w-full max-w-md rounded-lg border border-red-300 bg-red-50 p-4"
        >
            <p className="text-red-900">{error.message}</p>
            <div className="mt-4 flex flex-col gap-2">
                {canRetry && (
                    <button
                        type="button"
                        onClick={onRetry}
                        className="rounded bg-green-800 px-4 py-3 font-semibold text-white"
                    >
                        Try again
                    </button>
                )}
                <button
                    type="button"
                    onClick={onStartOver}
                    className="rounded border border-stone-400 bg-white px-4 py-3 font-semibold text-stone-800"
                >
                    Start over
                </button>
            </div>
        </div>
    );
}
