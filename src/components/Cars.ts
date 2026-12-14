
import type { CardData } from "../types/api.js";
import { showErrorAlert } from "../utils/alerts.js";

export default class Card {
    private _data: CardData;
    private _templateSelector: string;
    private _handleCardClick: () => void;
    private _handleLike: (id: string, liked: boolean) => Promise<CardData>;
    private _handleDelete: (id: string) => Promise<void>;
    private _currentUserId: string;

    constructor(
        data: CardData,
        templateSelector: string,
        handleCardClick: () => void,
        handleLike: (id: string, liked: boolean) => Promise<CardData>,
        handleDelete: (id: string) => Promise<void>,
        currentUserId: string
    ) {
        this._data = data;
        this._templateSelector = templateSelector;
        this._handleCardClick = handleCardClick;
        this._handleLike = handleLike;
        this._handleDelete = handleDelete;
        this._currentUserId = currentUserId;
    }

    private _getTemplate(): HTMLElement {
        const template = document.querySelector(
            this._templateSelector
        ) as HTMLTemplateElement;

        return template.content.querySelector(".card")!
            .cloneNode(true) as HTMLElement;
    }

    private _setEventListeners(element: HTMLElement): void {
        const likeButton = element.querySelector(
            ".card__like-button"
        ) as HTMLButtonElement;

        const deleteButton = element.querySelector(
            ".card__delete-button"
        ) as HTMLButtonElement;

        const image = element.querySelector(
            ".card__image"
        ) as HTMLImageElement;

        likeButton.classList.toggle(
            "card__like-button_is-active",
            this._data.isLiked
        );

        likeButton.addEventListener("click", async () => {
            try {
                const updatedCard = await this._handleLike(
                    this._data._id,
                    !this._data.isLiked
                );

                this._data = updatedCard;

                likeButton.classList.toggle(
                    "card__like-button_is-active",
                    updatedCard.isLiked
                );
            } catch (error) {
                console.error(error);
                showErrorAlert("No se pudo actualizar el like.");
            }
        });

        image.addEventListener("click", this._handleCardClick);

        if (this._data.owner !== this._currentUserId) {
            deleteButton.remove();
        } else {
            deleteButton.addEventListener("click", async () => {
                try {
                    await this._handleDelete(this._data._id);
                    element.remove();
                } catch (error) {
                    console.error(error);
                    showErrorAlert("No se pudo eliminar la tarjeta.");
                }
            });
        }
    }

    public generateCard(): HTMLElement {
        const element = this._getTemplate();

        const image = element.querySelector(
            ".card__image"
        ) as HTMLImageElement;

        const title = element.querySelector(
            ".card__title"
        ) as HTMLElement;

        title.textContent = this._data.name;
        image.src = this._data.link;
        image.alt = this._data.name;

        element.dataset.id = this._data._id;

        this._setEventListeners(element);

        return element;
    }
}
