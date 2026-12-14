var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import Popup from "./Popup.js";
export default class PopupWithForm extends Popup {
    constructor(popupSelector, handleFormSubmit) {
        super(popupSelector);
        this._formElement = this._popupElement.querySelector(".popup__form");
        this._inputList = this._formElement.querySelectorAll(".popup__input");
        this._submitButton = this._formElement.querySelector(".popup__button");
        this._initialButtonText = this._submitButton.textContent || "Guardar";
        this._handleFormSubmit = handleFormSubmit;
    }
    _getInputValues() {
        const values = {};
        this._inputList.forEach((input) => {
            values[input.name] = input.value;
        });
        return values;
    }
    setEventListeners() {
        const _super = Object.create(null, {
            setEventListeners: { get: () => super.setEventListeners }
        });
        super.setEventListeners();
        this._formElement.addEventListener("submit", (event) => __awaiter(this, void 0, void 0, function* () {
            event.preventDefault();
            this.setLoading(true);
            try {
                yield this._handleFormSubmit(this._getInputValues());
            }
            finally {
                this.setLoading(false);
            }
        }));
    }
    setLoading(isLoading) {
        this._submitButton.textContent = isLoading
            ? "Guardando..."
            : this._initialButtonText;
        this._submitButton.disabled = isLoading;
    }
    close() {
        super.close();
        this._formElement.reset();
    }
}
