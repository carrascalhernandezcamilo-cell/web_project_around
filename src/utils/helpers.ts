
export function queryRequired<T extends Element>(
    selector: string
): T {
    const element = document.querySelector(selector);

    if (!element) {
        throw new Error(`No se encontró el elemento: ${selector}`);
    }

    return element as T;
}
