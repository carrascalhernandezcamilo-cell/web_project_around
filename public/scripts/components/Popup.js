export default class Popup {
    constructor(popupSelector) {
        this._handleEscClose = (event) => {
            if (event.key === "Escape") {
                this.close();
            }
        };
        this._popupElement = document.querySelector(popupSelector);
    }
    open() {
        this._popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this._handleEscClose);
    }
    close() {
        this._popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this._handleEscClose);
    }
    setEventListeners() {
        this._popupElement.addEventListener("mousedown", (event) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        });
        const closeButton = this._popupElement.querySelector(".popup__close");
        closeButton.addEventListener("click", () => {
            this.close();
        });
    }
}
