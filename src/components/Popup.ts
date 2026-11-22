
export default class Popup {
    protected _popupElement: HTMLElement;

    constructor(popupSelector: string) {
        this._popupElement = document.querySelector(
            popupSelector
        ) as HTMLElement;
    }

    public open(): void {
        this._popupElement.classList.add("popup_is-opened");

        document.addEventListener(
            "keydown",
            this._handleEscClose
        );
    }

    public close(): void {
        this._popupElement.classList.remove("popup_is-opened");

        document.removeEventListener(
            "keydown",
            this._handleEscClose
        );
    }

    private _handleEscClose = (event: KeyboardEvent): void => {
        if (event.key === "Escape") {
            this.close();
        }
    };

    public setEventListeners(): void {
        this._popupElement.addEventListener("mousedown", (event: MouseEvent) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        });

        const closeButton = this._popupElement.querySelector(
            ".popup__close"
        ) as HTMLButtonElement;

        closeButton.addEventListener("click", () => {
            this.close();
        });
    }
}
