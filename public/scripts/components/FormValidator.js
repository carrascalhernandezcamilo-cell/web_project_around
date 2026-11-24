export default class FormValidator {
    constructor(config, formElement) {
        this._config = config;
        this._formElement = formElement;
        this._inputList = this._formElement.querySelectorAll(this._config.inputSelector);
        const submitButton = this._formElement.querySelector(this._config.submitButtonSelector);
        if (!(submitButton instanceof HTMLButtonElement)) {
            throw new Error("No se encontró el botón de envío del formulario.");
        }
        this._submitButton = submitButton;
    }
    // MOSTRAR ERROR DE VALIDACIÓN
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
    // OCULTAR ERROR DE VALIDACIÓN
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
    // COMPROBAR SI UN CAMPO ES VÁLIDO
    _checkInputValidity(input) {
        if (!input.validity.valid) {
            this._showInputError(input);
        }
        else {
            this._hideInputError(input);
        }
    }
    // COMPROBAR SI EXISTEN CAMPOS INVÁLIDOS
    _hasInvalidInput() {
        return Array.from(this._inputList).some((input) => !input.validity.valid);
    }
    // ACTIVAR O DESACTIVAR EL BOTÓN
    _toggleButtonState() {
        const hasInvalidInput = this._hasInvalidInput();
        this._submitButton.disabled = hasInvalidInput;
        this._submitButton.classList.toggle(this._config.inactiveButtonClass, hasInvalidInput);
    }
    // CONFIGURAR EVENTOS DE LOS CAMPOS
    _setEventListeners() {
        this._toggleButtonState();
        this._inputList.forEach((input) => {
            input.addEventListener("input", () => {
                this._checkInputValidity(input);
                this._toggleButtonState();
            });
        });
    }
    // ACTIVAR VALIDACIÓN
    enableValidation() {
        this._setEventListeners();
    }
    // RESTABLECER VALIDACIONES
    resetValidation() {
        this._inputList.forEach((input) => {
            this._hideInputError(input);
        });
        this._toggleButtonState();
    }
}
