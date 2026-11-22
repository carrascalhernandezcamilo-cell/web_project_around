
import {
    showConfirmAlert,
    showSuccessAlert,
} from "../utils/alerts.js";

export interface CardData {
    title: string;
    image: string;
    id?: string;
}

export default class Card {
    private _data: CardData;
    private _templateSelector: string;
    private _handleCardClick: () => void;

    constructor(
        data: CardData,
        templateSelector: string,
        handleCardClick: () => void
    ) {
        this._data = data;
        this._templateSelector = templateSelector;
        this._handleCardClick = handleCardClick;
    }

    private _getTemplate(): HTMLElement {
        const template = document.querySelector(
            this._templateSelector
        ) as HTMLTemplateElement;

        const cardElement = template.content
            .querySelector(".card")
            ?.cloneNode(true) as HTMLElement;

        return cardElement;
    }

    private _setEventListeners(cardElement: HTMLElement): void {
        const likeButton = cardElement.querySelector(
            ".card__like-button"
        ) as HTMLButtonElement;

        const deleteButton = cardElement.querySelector(
            ".card__delete-button"
        ) as HTMLButtonElement;

        const cardImage = cardElement.querySelector(
            ".card__image"
        ) as HTMLImageElement;

        likeButton.addEventListener("click", () => {
            likeButton.classList.toggle(
                "card__like-button_is-active"
            );
        });

        cardImage.addEventListener("click", () => {
            this._handleCardClick();
        });

        deleteButton.addEventListener("click", () => {
            showConfirmAlert(
                "¿Estás seguro de que quieres eliminar esta tarjeta?",
                () => {
                    cardElement.remove();

                    showSuccessAlert(
                        "Se eliminó correctamente."
                    );
                }
            );
        });
    }

    public generateCard(): HTMLElement {
        const cardElement = this._getTemplate();

        const cardImage = cardElement.querySelector(
            ".card__image"
        ) as HTMLImageElement;

        const cardTitle = cardElement.querySelector(
            ".card__title"
        ) as HTMLElement;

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
