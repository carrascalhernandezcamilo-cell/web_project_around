
import Popup from "./Popup.js";

export default class PopupWithImage extends Popup {
    private _imageElement: HTMLImageElement;
    private _captionElement: HTMLElement;

    constructor(popupSelector: string) {
        super(popupSelector);

        this._imageElement = this._popupElement.querySelector(
            ".popup__image"
        ) as HTMLImageElement;

        this._captionElement = this._popupElement.querySelector(
            ".popup__caption"
        ) as HTMLElement;
    }


    public open(): void;
    public open(imageSrc: string, imageAlt: string): void;

    public open(imageSrc?: string, imageAlt?: string): void {
        if (imageSrc && imageAlt) {
            this._imageElement.src = imageSrc;
            this._imageElement.alt = imageAlt;
            this._captionElement.textContent = imageAlt;
        }

        super.open();
    }

}

