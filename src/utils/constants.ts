
import { CardData } from "../components/Cars";

export const defaultFormConfig = {
    inputSelector: ".popup__input",
    submitButtonSelector: ".popup__button",
    inactiveButtonClass: "popup__button_disabled",
    inputErrorClass: "popup__input_type_error",
    errorClass: "popup__input-error_active",
};

export const initialCards: CardData[] = [
    {
        title: "Valle de Yosemite",
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
    },
    {
        title: "Lago Louise",
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
    },
    {
        title: "Montañas Calvas",
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
    },
    {
        title: "Latemar",
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
    },
    {
        title: "Parque Nacional de la Vanoise",
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
    },
    {
        title: "Lago di Braies",
        image: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
    },
];

export const profileSelectors = {
    name: ".profile__title",
    about: ".profile__description",
};

export const popupSelectors = {
    editProfile: "#edit-popup",
    addCard: "#new-card-popup",
    image: "#image-popup",
};
