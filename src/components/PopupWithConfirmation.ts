
import Popup from "./Popup.js";

export default class PopupWithConfirmation extends Popup {
    private _confirmButton: HTMLButtonElement;
    private _handleConfirm: (() => void | Promise<void>) | null = null;

    constructor(popupSelector: string) {
        super(popupSelector);

        this._confirmButton = this._popupElement.querySelector(
            ".popup__button"
        ) as HTMLButtonElement;
    }

    public setSubmitAction(action: () => void | Promise<void>): void {
        this._handleConfirm = action;
    }

    public setEventListeners(): void {
        super.setEventListeners();

        this._confirmButton.addEventListener("click", async () => {
            if (this._handleConfirm) {
                await this._handleConfirm();
            }
        });
    }
}
