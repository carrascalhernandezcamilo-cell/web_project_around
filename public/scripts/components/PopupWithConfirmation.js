import Popup from "./Popup.js";
export default class PopupWithConfirmation extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this._handleConfirm = null;
        this._confirmButton = this._popupElement.querySelector(".popup__button");
    }
    setSubmitAction(action) {
        this._handleConfirm = action;
    }
    setEventListeners() {
        super.setEventListeners();
        this._confirmButton.addEventListener("click", () => {
            if (this._handleConfirm) {
                this._handleConfirm();
            }
        });
    }
}
