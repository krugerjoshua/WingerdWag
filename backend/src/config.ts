const port = Number(process.env.PORT ?? 3001)

// Fail at startup, not on the first request, if configuration is wrong.
const maxUploadBytes = Number(process.env.MAX_UPLOAD_BYTES ?? 2 * 1024 * 1024)
if (!Number.isInteger(maxUploadBytes) || maxUploadBytes < 1) {
    throw new Error('Invalid MAX_UPLOAD_BYTES')
}

export const config = {
    port,
    nodeEnv: process.env.NODE_ENV ?? 'development',
    maxUploadBytes: Number(process.env.MAX_UPLOAD_BYTES ?? 2 * 1024 * 1024),
}