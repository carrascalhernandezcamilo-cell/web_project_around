export function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    }
    catch (error) {
        console.error("Error al guardar en localStorage:", error);
    }
}
export function getFromStorage(key, defaultValue) {
    try {
        const data = localStorage.getItem(key);
        if (data === null) {
            return defaultValue;
        }
        return JSON.parse(data);
    }
    catch (error) {
        console.error("Error al recuperar datos de localStorage:", error);
        return defaultValue;
    }
}
export function removeFromStorage(key) {
    localStorage.removeItem(key);
}
export function clearStorage() {
    localStorage.clear();
}
