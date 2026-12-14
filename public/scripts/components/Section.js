export default class Section {
    constructor({ data, renderer, containerSelector, }) {
        this._renderedItems = data;
        this._renderer = renderer;
        const container = document.querySelector(containerSelector);
        if (!container) {
            throw new Error(`No se encontró el contenedor: ${containerSelector}`);
        }
        this._container = container;
    }
    renderItems() {
        this._renderedItems.forEach((item) => {
            this.addItem(this._renderer(item));
        });
    }
    addItem(element) {
        this._container.prepend(element);
    }
}
