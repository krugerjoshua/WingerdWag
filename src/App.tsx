import { useState, useEffect } from "react";
import { DisclaimerGate } from "./components/DisclaimerGate";
import { ErrorView } from "./components/ErrorView";
import { ImageUpload } from "./components/ImageUpload";
import { DiagnosisReport } from "./components/report/DiagnosisReport";
import { RETRYABLE } from "./content/errorMessages";
import type { PreparedImage } from "./lib/imagePrep";
import { reset, runDiagnosis } from "./store/diagnosisSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

function App() {
    useEffect(() => {
        fetch("/api/health")
            .then((r) => r.json())
            .then(console.log)
            .catch(console.error);
    }, []);
    
    const dispatch = useAppDispatch();
    const { status, diagnosis, error } = useAppSelector((s) => s.diagnosis);
    const [image, setImage] = useState<PreparedImage | null>(null);

    function submit() {
        if (image) void dispatch(runDiagnosis(image));
    }

    function startOver() {
        dispatch(reset());
        setImage(null);
    }

    return (
        <DisclaimerGate>
            <main className="flex min-h-screen flex-col items-center gap-6 bg-stone-100 p-4">
                <h1 className="text-3xl font-bold text-green-800">
                    WingerdWag
                </h1>

                {status === "idle" && (
                    <>
                        <ImageUpload onPrepared={setImage} />
                        <button
                            type="button"
                            onClick={submit}
                            disabled={!image}
                            className="w-full max-w-md rounded bg-green-800 px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Diagnose this photo
                        </button>
                    </>
                )}

                {status === "loading" && (
                    <p role="status" className="animate-pulse text-stone-700">
                        Analysing your photo...
                    </p>
                )}

                {status === "failed" && error && (
                    <ErrorView
                        error={error}
                        canRetry={RETRYABLE.has(error.code) && image !== null}
                        onRetry={submit}
                        onStartOver={startOver}
                    />
                )}

                {status === "succeeded" && diagnosis && (
                    <>
                        <DiagnosisReport diagnosis={diagnosis} />
                        <button
                            type="button"
                            onClick={startOver}
                            className="w-full max-w-md rounded border border-stone-400 bg-white px-4 py-3 font-semibold text-stone-800"
                        >
                            Check another photo
                        </button>
                    </>
                )}
            </main>
        </DisclaimerGate>
    );
}

export default App;
