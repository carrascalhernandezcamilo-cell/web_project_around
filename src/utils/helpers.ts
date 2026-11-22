
export function queryRequired<T extends HTMLElement>(
    selector: string
): T {
    const element = document.querySelector<T>(selector);

    if (!element) {
        throw new Error(`No se encontró el elemento: ${selector}`);
    }

    return element;
}

export function readFileAsDataURL(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            if (typeof reader.result === "string") {
                resolve(reader.result);
            } else {
                reject(new Error("No se pudo leer el archivo."));
            }
        };

        reader.onerror = () => {
            reject(new Error("Error al leer el archivo."));
        };

        reader.readAsDataURL(file);
    });
}
