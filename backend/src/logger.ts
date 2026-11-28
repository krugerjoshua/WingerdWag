type Level = 'info' | 'warn' | 'error'

// One JSON object per line on stdout, so the host can collect and search it.
export function log(level: Level, message: string, fields: Record<string, unknown> = {}): void {
    // Caller fields come first so they can't overwrite time/level/message.
    const line = JSON.stringify({ ...fields, time: new Date().toISOString(), level, message })
    process.stdout.write(line + '\n')
}