
type RendererFunction<T> = (item: T) => HTMLElement;

interface SectionProps<T> {
    data: T[];
    renderer: RendererFunction<T>;
    containerSelector: string;
}

export default class Section<T> {
    private _renderedItems: T[];
    private _renderer: RendererFunction<T>;
    private _container: HTMLElement;

    constructor({
        data,
        renderer,
        containerSelector,
    }: SectionProps<T>) {
        this._renderedItems = data;
        this._renderer = renderer;

        const container = document.querySelector(containerSelector);

        if (!container) {
            throw new Error(
                `No se encontró el contenedor: ${containerSelector}`
            );
        }

        this._container = container as HTMLElement;
    }

    public renderItems(): void {
        this._renderedItems.forEach((item) => {
            const element = this._renderer(item);
            this.addItem(element);
        });
    }

    public addItem(element: HTMLElement): void {
        this._container.prepend(element);
    }
}
