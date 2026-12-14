var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { showErrorAlert } from "../utils/alerts.js";
export default class Card {
    constructor(data, templateSelector, handleCardClick, handleLike, handleDelete, currentUserId) {
        this._data = data;
        this._templateSelector = templateSelector;
        this._handleCardClick = handleCardClick;
        this._handleLike = handleLike;
        this._handleDelete = handleDelete;
        this._currentUserId = currentUserId;
    }
    _getTemplate() {
        const template = document.querySelector(this._templateSelector);
        return template.content.querySelector(".card")
            .cloneNode(true);
    }
    _setEventListeners(element) {
        const likeButton = element.querySelector(".card__like-button");
        const deleteButton = element.querySelector(".card__delete-button");
        const image = element.querySelector(".card__image");
        likeButton.classList.toggle("card__like-button_is-active", this._data.isLiked);
        likeButton.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
            try {
                const updatedCard = yield this._handleLike(this._data._id, !this._data.isLiked);
                this._data = updatedCard;
                likeButton.classList.toggle("card__like-button_is-active", updatedCard.isLiked);
            }
            catch (error) {
                console.error(error);
                showErrorAlert("No se pudo actualizar el like.");
            }
        }));
        image.addEventListener("click", this._handleCardClick);
        if (this._data.owner !== this._currentUserId) {
            deleteButton.remove();
        }
        else {
            deleteButton.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
                try {
                    yield this._handleDelete(this._data._id);
                    element.remove();
                }
                catch (error) {
                    console.error(error);
                    showErrorAlert("No se pudo eliminar la tarjeta.");
                }
            }));
        }
    }
    generateCard() {
        const element = this._getTemplate();
        const image = element.querySelector(".card__image");
        const title = element.querySelector(".card__title");
        title.textContent = this._data.name;
        image.src = this._data.link;
        image.alt = this._data.name;
        element.dataset.id = this._data._id;
        this._setEventListeners(element);
        return element;
    }
}
