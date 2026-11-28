const port = Number(process.env.PORT ?? 3001)

// Fail at startup, not on the first request, if configuration is wrong.
if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT: "${process.env.PORT}"`)
}

export const config = {
    port,
    nodeEnv: process.env.NODE_ENV ?? 'development',
}