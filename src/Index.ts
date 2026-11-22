
import Card, { CardData } from "./components/Cars.js";
import Section from "./components/Section.js";
import FormValidator from "./components/FormValidator.js";
import PopupWithForm from "./components/PopupWithForm.js";
import PopupWithImage from "./components/PopupWithImage.js";
import UserInfo from "./components/UserInfo.js";

import { defaultFormConfig, initialCards, profileSelectors, popupSelectors } from "./utils/constants.js";

import { readFileAsDataURL, queryRequired } from "./utils/helpers.js";

import { showSuccessAlert, showErrorAlert } from "./utils/alerts.js";

// PERFIL DEL USUARIO
const userInfo = new UserInfo({
    userNameSelector: profileSelectors.name,
    userAboutSelector: profileSelectors.about,
});

// POPUP PARA MOSTRAR IMÁGENES
const imagePopup = new PopupWithImage(popupSelectors.image);
imagePopup.setEventListeners();

// FUNCIÓN PARA CREAR TARJETAS
const createCard = (data: CardData): HTMLElement => {
    const card = new Card(
        data,
        "#card-template",
        () => {
            imagePopup.open(data.image, data.title);
        }
    );

    return card.generateCard();
};

// SECCIÓN DE TARJETAS
const cardSection = new Section({
    data: initialCards,
    renderer: createCard,
    containerSelector: ".cards__list",
});

cardSection.renderItems();

// POPUP PARA EDITAR PERFIL
const editProfilePopup = new PopupWithForm(
    popupSelectors.editProfile,
    (inputValues) => {
        userInfo.setUserInfo({
            name: inputValues.name,
            about: inputValues.description,
        });

        editProfilePopup.close();
        showSuccessAlert("Perfil actualizado correctamente.");
    }
);

editProfilePopup.setEventListeners();

// POPUP PARA AGREGAR TARJETAS
const addCardPopup = new PopupWithForm(
    popupSelectors.addCard,
    async (inputValues) => {
        try {
            const imageInput = queryRequired<HTMLInputElement>("#card-image");
            const file = imageInput.files?.[0];

            if (!file) {
                showErrorAlert("Selecciona una imagen.");
                return;
            }

            const image = await readFileAsDataURL(file);

            const newCard: CardData = {
                title: inputValues["place-name"],
                image: image,
            };

            cardSection.addItem(createCard(newCard));

            addCardPopup.close();

            showSuccessAlert("Tarjeta creada correctamente.");
        } catch (error) {
            showErrorAlert("No se pudo crear la tarjeta.");
            console.error(error);
        }
    }
);

addCardPopup.setEventListeners();

// VALIDACIÓN DEL FORMULARIO DE PERFIL
const editProfileForm = queryRequired<HTMLFormElement>(
    "#edit-profile-form"
);

const editProfileValidator = new FormValidator(
    defaultFormConfig,
    editProfileForm
);

editProfileValidator.enableValidation();

// VALIDACIÓN DEL FORMULARIO DE TARJETAS
const addCardForm = queryRequired<HTMLFormElement>(
    "#new-card-form"
);

const addCardValidator = new FormValidator(
    defaultFormConfig,
    addCardForm
);

addCardValidator.enableValidation();

// BOTÓN EDITAR PERFIL
const editButton = queryRequired<HTMLButtonElement>(
    ".profile__edit-button"
);

editButton.addEventListener("click", () => {
    const userData = userInfo.getUserInfo();

    const nameInput = queryRequired<HTMLInputElement>(
        ".popup__input_type_name"
    );

    const descriptionInput = queryRequired<HTMLInputElement>(
        ".popup__input_type_description"
    );

    nameInput.value = userData.name;
    descriptionInput.value = userData.about;

    editProfilePopup.open();
});

// BOTÓN AGREGAR TARJETA
const addButton = queryRequired<HTMLButtonElement>(
    ".profile__add-button"
);

addButton.addEventListener("click", () => {
    addCardPopup.open();
});
