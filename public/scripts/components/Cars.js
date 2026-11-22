import { showConfirmAlert, showSuccessAlert, } from "../utils/alerts.js";
export default class Card {
    constructor(data, templateSelector, handleCardClick) {
        this._data = data;
        this._templateSelector = templateSelector;
        this._handleCardClick = handleCardClick;
    }
    _getTemplate() {
        var _a;
        const template = document.querySelector(this._templateSelector);
        const cardElement = (_a = template.content
            .querySelector(".card")) === null || _a === void 0 ? void 0 : _a.cloneNode(true);
        return cardElement;
    }
    _setEventListeners(cardElement) {
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        const cardImage = cardElement.querySelector(".card__image");
        likeButton.addEventListener("click", () => {
            likeButton.classList.toggle("card__like-button_is-active");
        });
        cardImage.addEventListener("click", () => {
            this._handleCardClick();
        });
        deleteButton.addEventListener("click", () => {
            showConfirmAlert("¿Estás seguro de que quieres eliminar esta tarjeta?", () => {
                cardElement.remove();
                showSuccessAlert("Se eliminó correctamente.");
            });
        });
    }
    generateCard() {
        const cardElement = this._getTemplate();
        const cardImage = cardElement.querySelector(".card__image");
        const cardTitle = cardElement.querySelector(".card__title");
        cardTitle.textContent = this._data.title;
        cardImage.src = this._data.image;
        cardImage.alt = this._data.title;
        if (this._data.id) {
            cardElement.dataset.id = this._data.id;
        }
        this._setEventListeners(cardElement);
        return cardElement;
    }
}
