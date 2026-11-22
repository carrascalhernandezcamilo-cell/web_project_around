
interface FormConfig {
    inputSelector: string;
    submitButtonSelector: string;
    inactiveButtonClass: string;
    inputErrorClass: string;
    errorClass: string;
}

export default class FormValidator {
    private _config: FormConfig;
    private _formElement: HTMLFormElement;
    private _inputList: NodeListOf<HTMLInputElement>;
    private _submitButton: HTMLButtonElement;

    constructor(config: FormConfig, formElement: HTMLFormElement) {
        this._config = config;
        this._formElement = formElement;

        this._inputList = this._formElement.querySelectorAll(
            this._config.inputSelector
        );

        this._submitButton = this._formElement.querySelector(
            this._config.submitButtonSelector
        ) as HTMLButtonElement;
    }

    private _showInputError(input: HTMLInputElement): void {
        const errorElement = this._formElement.querySelector(
            `.${input.name}-input-error`
        ) as HTMLElement | null;

        if (!errorElement) {
            console.error(
                `No se encontró el mensaje de error para: ${input.name}`
            );
            return;
        }

        errorElement.textContent = input.validationMessage;
        errorElement.classList.add(this._config.errorClass);
        input.classList.add(this._config.inputErrorClass);
    }

    private _hideInputError(input: HTMLInputElement): void {
        const errorElement = this._formElement.querySelector(
            `.${input.name}-input-error`
        ) as HTMLElement | null;

        input.classList.remove(this._config.inputErrorClass);

        if (!errorElement) {
            console.error(
                `No se encontró el mensaje de error para: ${input.name}`
            );
            return;
        }

        errorElement.textContent = "";
        errorElement.classList.remove(this._config.errorClass);
    }

    private _checkInputValidity(input: HTMLInputElement): void {
        if (!input.validity.valid) {
            this._showInputError(input);
        } else {
            this._hideInputError(input);
        }
    }

    private _hasInvalidInput(): boolean {
        return Array.from(this._inputList).some(
            (input) => !input.validity.valid
        );
    }

    private _toggleButtonState(): void {
        if (this._hasInvalidInput()) {
            this._submitButton.disabled = true;

            this._submitButton.classList.add(
                this._config.inactiveButtonClass
            );
        } else {
            this._submitButton.disabled = false;

            this._submitButton.classList.remove(
                this._config.inactiveButtonClass
            );
        }
    }

    private _setEventListeners(): void {
        this._toggleButtonState();

        this._inputList.forEach((input) => {
            input.addEventListener("input", (event: Event) => {
                const target = event.target as HTMLInputElement;

                this._checkInputValidity(target);
                this._toggleButtonState();
            });
        });
    }

    public enableValidation(): void {
        this._setEventListeners();
    }

    public resetValidation(): void {
        this._inputList.forEach((input) => {
            this._hideInputError(input);
        });

        this._toggleButtonState();
    }
}
