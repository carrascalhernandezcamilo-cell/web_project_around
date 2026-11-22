import Popup from "./Popup.js";
export default class PopupWithImage extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this._imageElement = this._popupElement.querySelector(".popup__image");
        this._captionElement = this._popupElement.querySelector(".popup__caption");
    }
    open(imageSrc, imageAlt) {
        if (imageSrc && imageAlt) {
            this._imageElement.src = imageSrc;
            this._imageElement.alt = imageAlt;
            this._captionElement.textContent = imageAlt;
        }
        super.open();
    }
}
