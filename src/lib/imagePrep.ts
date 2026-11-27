// Placeholder values. The real upload limit is an open decision (context doc, section 14).
// Log real output sizes and adjust.
export const MAX_INPUT_BYTES = 15 * 1024 * 1024
export const MAX_DIMENSION = 1600
export const JPEG_QUALITY = 0.85

export interface PreparedImage {
    blob: Blob
    width: number
    height: number
    originalBytes: number
}

export type PrepResult =
    | { ok: true; image: PreparedImage }
    | { ok: false; message: string }

function fail(message: string): PrepResult {
    return { ok: false, message }
}

export async function prepareImage(file: File): Promise<PrepResult> {
    if (!file.type.startsWith('image/')) {
        return fail('That file is not a photo. Please choose a photo of the vine leaf.')
    }
    if (file.size > MAX_INPUT_BYTES) {
        return fail('That photo is too large. Please choose a smaller one.')
    }

    let bitmap: ImageBitmap
    try {
        bitmap = await createImageBitmap(file)
    } catch {
        return fail("We couldn't read that photo. Try a JPEG or PNG.")
    }

    try {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
        const width = Math.round(bitmap.width * scale)
        const height = Math.round(bitmap.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) return fail('Your browser could not process the photo.')

        // JPEG has no transparency; without this, transparent PNG areas turn black.
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(bitmap, 0, 0, width, height)

        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY),
        )
        if (!blob) return fail('Your browser could not process the photo.')

        return { ok: true, image: { blob, width, height, originalBytes: file.size } }
    } finally {
        bitmap.close() // frees the decoded image memory
    }
}