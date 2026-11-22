
type RendererFunction = (item: any) => HTMLElement;

interface SectionProps {
    data: any[];
    renderer: RendererFunction;
    containerSelector: string;
}

export default class Section {
    private renderedItems: any[];
    private renderer: RendererFunction;
    private container: HTMLElement;

    constructor({ data, renderer, containerSelector }: SectionProps) {
        this.renderedItems = data;
        this.renderer = renderer;

        const container = document.querySelector(containerSelector);

        if (!container) {
            throw new Error(`No se encontró el contenedor: ${containerSelector}`);
        }

        this.container = container as HTMLElement;
    }

    public renderItems(): void {
        this.renderedItems.forEach((item) => {
            const element = this.renderer(item);
            this.addItem(element);
        });
    }

    public addItem(element: HTMLElement): void {
        this.container.prepend(element);
    }
}
