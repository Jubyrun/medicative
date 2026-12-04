'use client';

export function createUuid(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

export function saveWorkflowRecord<T>(storageKey: string, record: T): void {
    if (typeof window === 'undefined') {
        return;
    }
    try {
        window.sessionStorage.setItem(`medicative_${storageKey}`, JSON.stringify(record));
    } catch {
        // Ignore storage quota errors in restricted browsing modes.
    }
}

export function loadWorkflowRecord<T>(storageKey: string): T | null {
    if (typeof window === 'undefined') {
        return null;
    }
    try {
        const raw = window.sessionStorage.getItem(`medicative_${storageKey}`);
        return raw ? (JSON.parse(raw) as T) : null;
    } catch {
        return null;
    }
}
