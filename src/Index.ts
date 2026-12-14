
import Card from "./components/Cars.js";
import Section from "./components/Section.js";
import FormValidator from "./components/FormValidator.js";
import PopupWithForm from "./components/PopupWithForm.js";
import PopupWithImage from "./components/PopupWithImage.js";
import PopupWithConfirmation from "./components/PopupWithConfirmation.js";
import UserInfo from "./components/UserInfo.js";
import { api } from "./components/api.js";

import type { CardData } from "./types/api.js";

import {
    defaultFormConfig,
    profileSelectors,
    popupSelectors,
} from "./utils/constants.js";

import { queryRequired } from "./utils/helpers.js";
import {
    showErrorAlert,
    showSuccessAlert,
} from "./utils/alerts.js";

// PERFIL DEL USUARIO
const userInfo = new UserInfo({
    userNameSelector: profileSelectors.name,
    userAboutSelector: profileSelectors.about,
    userAvatarSelector: profileSelectors.avatar,
});

// POPUP DE IMÁGENES
const imagePopup = new PopupWithImage(popupSelectors.image);
imagePopup.setEventListeners();

// POPUP DE CONFIRMACIÓN
const deletePopup = new PopupWithConfirmation(
    popupSelectors.deleteCard
);
deletePopup.setEventListeners();

// VARIABLES
let currentUserId = "";
let cardSection: Section<CardData>;

// CREAR TARJETAS
const createCard = (data: CardData): HTMLElement => {
    return new Card(
        data,
        "#card-template",

        () => {
            imagePopup.open(data.link, data.name);
        },

        async (id, liked) => {
            return await api.changeLikeCard(id, liked);
        },

        (id) => {
            return new Promise<void>((resolve, reject) => {
                deletePopup.setSubmitAction(async () => {
                    try {
                        await api.deleteCard(id);

                        deletePopup.close();
                        resolve();

                        showSuccessAlert("Tarjeta eliminada.");
                    } catch (error) {
                        console.error(error);

                        deletePopup.close();
                        reject(error);

                        showErrorAlert(
                            "No se pudo eliminar la tarjeta."
                        );
                    }
                });

                deletePopup.open();
            });
        },

        currentUserId
    ).generateCard();
};

// CARGAR DATOS INICIALES
const loadInitialData = async (): Promise<void> => {
    try {
        const [userData, initialCards] = await Promise.all([
            api.getUserInfo(),
            api.getInitialCards(),
        ]);

        currentUserId = userData._id;

        console.log("Tarjetas recibidas:", initialCards);
        console.log("Total de tarjetas:", initialCards.length);

        // ACTUALIZAR PERFIL
        userInfo.setUserInfo(userData);

        // CREAR SECCIÓN DE TARJETAS
        cardSection = new Section<CardData>({
            data: initialCards,
            renderer: createCard,
            containerSelector: ".cards__list",
        });

        // MOSTRAR TODAS LAS TARJETAS
        cardSection.renderItems();

        console.log(
            "Tarjetas mostradas:",
            document.querySelectorAll(".cards__list .card").length
        );

    } catch (error) {
        console.error("Error al cargar los datos iniciales:", error);
        showErrorAlert("No se pudieron cargar los datos.");
    }
};

// POPUP EDITAR PERFIL
const editProfilePopup = new PopupWithForm(
    popupSelectors.editProfile,
    async (values) => {
        try {
            const updatedUser = await api.updateUserInfo({
                name: values.name,
                about: values.description,
            });

            userInfo.setUserInfo(updatedUser);
            editProfilePopup.close();

            showSuccessAlert(
                "Perfil actualizado correctamente.",
                "¡Actualizado!"
            );
        } catch (error) {
            console.error(error);
            showErrorAlert("No se pudo actualizar el perfil.");
        }
    }
);

editProfilePopup.setEventListeners();

// POPUP AGREGAR TARJETAS
const addCardPopup = new PopupWithForm(
    popupSelectors.addCard,
    async (values) => {
        try {
            const newCard = await api.addCard({
                name: values["place-name"],
                link: values.image,
            });

            cardSection.addItem(createCard(newCard));

            addCardPopup.close();

            showSuccessAlert(
                "Tarjeta creada exitosamente.",
                "¡Creado!"
            );
        } catch (error) {
            console.error(error);
            showErrorAlert("No se pudo crear la tarjeta.");
        }
    }
);

addCardPopup.setEventListeners();

// POPUP ACTUALIZAR AVATAR
const avatarPopup = new PopupWithForm(
    popupSelectors.avatar,
    async (values) => {
        try {
            const updatedUser = await api.updateAvatar({
                avatar: values.avatar,
            });

            userInfo.setUserInfo(updatedUser);
            avatarPopup.close();

            showSuccessAlert(
                "Foto de perfil actualizada.",
                "¡Actualizada!"
            );
        } catch (error) {
            console.error(error);
            showErrorAlert(
                "No se pudo actualizar la foto de perfil."
            );
        }
    }
);

avatarPopup.setEventListeners();

// VALIDACIONES
const editProfileForm = queryRequired<HTMLFormElement>(
    "#edit-profile-form"
);

const addCardForm = queryRequired<HTMLFormElement>(
    "#new-card-form"
);

const avatarForm = queryRequired<HTMLFormElement>(
    "#avatar-form"
);

new FormValidator(
    defaultFormConfig,
    editProfileForm
).enableValidation();

new FormValidator(
    defaultFormConfig,
    addCardForm
).enableValidation();

new FormValidator(
    defaultFormConfig,
    avatarForm
).enableValidation();

// BOTÓN EDITAR PERFIL
const editButton = queryRequired<HTMLButtonElement>(
    ".profile__edit-button"
);

editButton.addEventListener("click", () => {
    const userData = userInfo.getUserInfo();

    queryRequired<HTMLInputElement>(
        ".popup__input_type_name"
    ).value = userData.name;

    queryRequired<HTMLInputElement>(
        ".popup__input_type_description"
    ).value = userData.about;

    editProfilePopup.open();
});

// BOTÓN AGREGAR TARJETA
const addButton = queryRequired<HTMLButtonElement>(
    ".profile__add-button"
);

addButton.addEventListener("click", () => {
    addCardPopup.open();
});

// BOTÓN ACTUALIZAR AVATAR
const avatarButton = queryRequired<HTMLButtonElement>(
    ".profile__avatar-edit"
);

avatarButton.addEventListener("click", () => {
    avatarPopup.open();
});

// INICIAR APLICACIÓN
loadInitialData();
