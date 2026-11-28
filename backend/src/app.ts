import express from 'express'
import { log } from './logger.js'

export function createApp() {
    const app = express()
    app.disable('x-powered-by')

    // Basic request log. Deliberately records only method, path, status and timing.
    app.use((req, res, next) => {
        const start = process.hrtime.bigint()
        const path = req.path // path only: query strings can carry tokens later
        res.on('finish', () => {
            log('info', 'request', {
                method: req.method,
                path,
                status: res.statusCode,
                durationMs: Math.round(Number(process.hrtime.bigint() - start) / 1e6),
            })
        })
        next()
    })

    app.get('/api/health', (_req, res) => {
        res.json({ status: 'ok' })
    })

    return app
}