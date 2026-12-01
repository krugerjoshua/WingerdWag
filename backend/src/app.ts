import express from 'express'
import { log } from './logger.js'
import { config } from './config.js'

function jsonError(res: express.Response, status: number, code: string, message: string) {
    res.status(status).json({ error: { code, message } })
}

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

    app.post(
        '/api/diagnose',
        express.raw({ type: 'image/jpeg', limit: config.maxUploadBytes }),
        (req, res) => {
            // If the Content-Type didn't match, express.raw skips the body and req.body stays undefined.
            if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
                return jsonError(res, 415, 'INVALID_IMAGE', 'Please send a JPEG photo.')
            }
            // JPEG files start with the bytes FF D8 FF.
            const b = req.body
            if (!(b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)) {
                return jsonError(res, 400, 'INVALID_IMAGE', "That file isn't a valid photo.")
            }
            // Temporary Phase 2 milestone response. No model call yet.
            res.json({ status: 'received', bytes: b.length })
        },
    )

    // Minimal error handler so parser errors return JSON instead of an HTML page.
    // Phase 5 replaces this with the full version.
    app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
        const type = (err as { type?: unknown } | null)?.type
        if (type === 'entity.too.large') {
            return jsonError(res, 413, 'INVALID_IMAGE', 'That photo is too large.')
        }
        log('error', 'unhandled error', { name: err instanceof Error ? err.name : 'unknown' })
        jsonError(res, 500, 'UPSTREAM_UNAVAILABLE', 'The diagnosis service is having trouble.')
    })

    return app
}