
import Popup from "./Popup.js";

export interface FormValues {
    [key: string]: string;
}

export type FormSubmitCallback = (
    inputValues: FormValues
) => void | Promise<void>;

export default class PopupWithForm extends Popup {
    private _formElement: HTMLFormElement;
    private _inputList: NodeListOf<HTMLInputElement>;
    private _submitButton: HTMLButtonElement;
    private _handleFormSubmit: FormSubmitCallback;
    private _initialButtonText: string;

    constructor(
        popupSelector: string,
        handleFormSubmit: FormSubmitCallback
    ) {
        super(popupSelector);

        this._formElement = this._popupElement.querySelector(
            ".popup__form"
        ) as HTMLFormElement;

        this._inputList = this._formElement.querySelectorAll(
            ".popup__input"
        );

        this._submitButton = this._formElement.querySelector(
            ".popup__button"
        ) as HTMLButtonElement;

        this._initialButtonText = this._submitButton.textContent || "Guardar";
        this._handleFormSubmit = handleFormSubmit;
    }

    private _getInputValues(): FormValues {
        const values: FormValues = {};

        this._inputList.forEach((input) => {
            values[input.name] = input.value;
        });

        return values;
    }

    public setEventListeners(): void {
        super.setEventListeners();

        this._formElement.addEventListener("submit", async (event) => {
            event.preventDefault();

            this.setLoading(true);

            try {
                await this._handleFormSubmit(this._getInputValues());
            } finally {
                this.setLoading(false);
            }
        });
    }

    public setLoading(isLoading: boolean): void {
        this._submitButton.textContent = isLoading
            ? "Guardando..."
            : this._initialButtonText;

        this._submitButton.disabled = isLoading;
    }

    public close(): void {
        super.close();
        this._formElement.reset();
    }
}
