import { useEffect, useState, type DragEvent, type ChangeEvent } from "react";
import { prepareImage, type PreparedImage } from "../lib/imagePrep";

interface Props {
    onPrepared: (image: PreparedImage | null) => void;
}

export function ImageUpload({ onPrepared }: Props) {
    const [preview, setPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [info, setInfo] = useState<string | null>(null)

    // Revoke the old object URL when it changes or the component unmounts.
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    async function handleFile(file: File) {
        setBusy(true);
        setError(null);
        const result = await prepareImage(file);
        setBusy(false);

        if (!result.ok) {
            setError(result.message);
            setInfo(null);
            setPreview(null);
            onPrepared(null);
            return;
        }
        setPreview(URL.createObjectURL(result.image.blob));
        onPrepared(result.image);
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) void handleFile(file);
        e.target.value = ""; // allows choosing the same file again
    }

    function handleDrop(e: DragEvent<HTMLLabelElement>) {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) void handleFile(file);
    }

    return (
        <div className="w-full max-w-md">
            <label
                onDragOver={(e) => {
                    e.preventDefault(); // required, otherwise the browser rejects the drop
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 text-center focus-within:ring-2 focus-within:ring-green-700 ${
                    dragging
                        ? "border-green-700 bg-green-50"
                        : "border-stone-400 bg-white"
                }`}
            >
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleChange}
                    className="sr-only"
                />
                <span className="pointer-events-none font-semibold text-green-900">
                    {busy
                        ? "Preparing photo..."
                        : "Take or choose a photo of the leaf"}
                </span>
                <span className="pointer-events-none mt-1 text-sm text-stone-600">
                    or drag and drop one here
                </span>
            </label>

            {error && (
                <p role="alert" className="mt-3 text-red-700">
                    {error}
                </p>
            )}

            {preview && (
                <img
                    src={preview}
                    alt="Selected vine leaf, ready to submit"
                    className="mt-4 w-full rounded-lg"
                />
            )}
            {info && <p className="mt-2 text-xs text-stone-500">{info}</p>}
        </div>
    );
}
