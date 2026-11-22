
export function saveToStorage<T>(key: string, data: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error("Error al guardar en localStorage:", error);
    }
}

export function getFromStorage<T>(key: string, defaultValue: T): T {
    try {
        const data = localStorage.getItem(key);

        if (data === null) {
            return defaultValue;
        }

        return JSON.parse(data) as T;
    } catch (error) {
        console.error("Error al recuperar datos de localStorage:", error);
        return defaultValue;
    }
}

export function removeFromStorage(key: string): void {
    localStorage.removeItem(key);
}

export function clearStorage(): void {
    localStorage.clear();
}
