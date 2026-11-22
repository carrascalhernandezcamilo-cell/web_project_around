
import Popup from "./Popup.js";

export interface FormValues {
    [key: string]: string;
}

export type FormSubmitCallback = (inputValues: FormValues) => void;

export default class PopupWithForm extends Popup {
    private _formElement: HTMLFormElement;
    private _inputList: NodeListOf<HTMLInputElement>;
    private _handleFormSubmit: FormSubmitCallback;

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

        this._handleFormSubmit = handleFormSubmit;
    }

    private _getInputValues(): FormValues {
        const inputValues: FormValues = {};

        this._inputList.forEach((input) => {
            inputValues[input.name] = input.value;
        });

        return inputValues;
    }

    public setEventListeners(): void {
        super.setEventListeners();

        this._formElement.addEventListener(
            "submit",
            (event: SubmitEvent) => {
                event.preventDefault();

                this._handleFormSubmit(this._getInputValues());
            }
        );
    }

    public close(): void {
        super.close();

        this._formElement.reset();
    }
}
