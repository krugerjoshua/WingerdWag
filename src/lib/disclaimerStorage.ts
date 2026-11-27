const STORAGE_KEY = 'wingerdwag.disclaimer'

export function hasAcceptedDisclaimer(version: string): boolean {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return false
        const parsed: unknown = JSON.parse(raw)
        return (
            typeof parsed === 'object' &&
            parsed !== null &&
            (parsed as { version?: unknown }).version === version
        )
    } catch {
        return false
    }
}

export function saveDisclaimerAcceptance(version: string): void {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ version, acceptedAt: new Date().toISOString() }),
        )
    } catch {
        // Storage blocked (private mode, full). The user will just see the gate again.
    }
}