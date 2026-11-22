export default class Section {
    constructor({ data, renderer, containerSelector }) {
        this.renderedItems = data;
        this.renderer = renderer;
        const container = document.querySelector(containerSelector);
        if (!container) {
            throw new Error(`No se encontró el contenedor: ${containerSelector}`);
        }
        this.container = container;
    }
    renderItems() {
        this.renderedItems.forEach((item) => {
            const element = this.renderer(item);
            this.addItem(element);
        });
    }
    addItem(element) {
        this.container.prepend(element);
    }
}
