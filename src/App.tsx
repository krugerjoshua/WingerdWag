import { DisclaimerGate } from "./components/DisclaimerGate";
import { ImageUpload } from "./components/ImageUpload";
import { diagnosisService } from "./services";
import { useRef } from "react";
import { runDiagnosis, reset } from "./store/diagnosisSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import "./App.css";

function App() {
    const dispatch = useAppDispatch();
    const { status, diagnosis, error } = useAppSelector((s) => s.diagnosis);
    const inFlight = useRef<{ abort: () => void } | null>(null);
    return (
        <DisclaimerGate>
            <main className="flex min-h-screen flex-col items-center gap-6 bg-stone-100 p-4">
                <h1 className="text-3xl font-bold text-green-800">
                    WingerdWag
                </h1>
                <ImageUpload
                    onPrepared={(img) => {
                        inFlight.current?.abort(); // cancel the previous request, if any
                        if (img) {
                            inFlight.current = dispatch(runDiagnosis(img));
                        } else {
                            inFlight.current = null;
                            dispatch(reset());
                        }
                    }}
                />
                <p>Status: {status}</p>
                {error && (
                    <p role="alert" className="text-red-700">
                        {error.message}
                    </p>
                )}
                {diagnosis && (
                    <pre className="text-xs">
                        {JSON.stringify(diagnosis, null, 2)}
                    </pre>
                )}
            </main>
        </DisclaimerGate>
    );
}

export default App;
