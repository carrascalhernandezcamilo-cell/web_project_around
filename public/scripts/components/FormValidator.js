export default class FormValidator {
    constructor(config, formElement) {
        this._config = config;
        this._formElement = formElement;
        this._inputList = this._formElement.querySelectorAll(this._config.inputSelector);
        this._submitButton = this._formElement.querySelector(this._config.submitButtonSelector);
    }
    _showInputError(input) {
        const errorElement = this._formElement.querySelector(`.${input.name}-input-error`);
        if (!errorElement) {
            console.error(`No se encontró el mensaje de error para: ${input.name}`);
            return;
        }
        errorElement.textContent = input.validationMessage;
        errorElement.classList.add(this._config.errorClass);
        input.classList.add(this._config.inputErrorClass);
    }
    _hideInputError(input) {
        const errorElement = this._formElement.querySelector(`.${input.name}-input-error`);
        input.classList.remove(this._config.inputErrorClass);
        if (!errorElement) {
            console.error(`No se encontró el mensaje de error para: ${input.name}`);
            return;
        }
        errorElement.textContent = "";
        errorElement.classList.remove(this._config.errorClass);
    }
    _checkInputValidity(input) {
        if (!input.validity.valid) {
            this._showInputError(input);
        }
        else {
            this._hideInputError(input);
        }
    }
    _hasInvalidInput() {
        return Array.from(this._inputList).some((input) => !input.validity.valid);
    }
    _toggleButtonState() {
        if (this._hasInvalidInput()) {
            this._submitButton.disabled = true;
            this._submitButton.classList.add(this._config.inactiveButtonClass);
        }
        else {
            this._submitButton.disabled = false;
            this._submitButton.classList.remove(this._config.inactiveButtonClass);
        }
    }
    _setEventListeners() {
        this._toggleButtonState();
        this._inputList.forEach((input) => {
            input.addEventListener("input", (event) => {
                const target = event.target;
                this._checkInputValidity(target);
                this._toggleButtonState();
            });
        });
    }
    enableValidation() {
        this._setEventListeners();
    }
    resetValidation() {
        this._inputList.forEach((input) => {
            this._hideInputError(input);
        });
        this._toggleButtonState();
    }
}
