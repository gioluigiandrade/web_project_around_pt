import {
  getUserInfo,
  getInitialCards,
  updateUserInfo,
  addNewCard,
} from "../api.js";
import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";

// Dados iniciais dos cartões
// const initialCards = [
//   {
//     name: "Vale de Yosemite",
//     link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
//   },
//   {
//     name: "Lago Louise",
//     link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
//   },
//   {
//     name: "Montanhas Carecas",
//     link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
//   },
//   {
//     name: "Latemar",
//     link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
//   },
//   {
//     name: "Parque Nacional Vanoise",
//     link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
//   },
//   {
//     name: "Lago di Braies",
//     link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
//   },
// ];

// Configuração da validação
const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

// Elementos dos cartões
const cardTemplate = "#card-template";
// const cardsContainer = document.querySelector(".cards__list");

// Elementos do perfil
const editButton = document.querySelector(".profile__edit-button");
// const editPopup = document.querySelector("#edit-popup");
const editForm = document.querySelector("#edit-profile-form");

const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

const nameInput = document.querySelector(".popup__input_type_name");
const descriptionInput = document.querySelector(
  ".popup__input_type_description",
);

// Elementos do formulário de novo cartão
const addButton = document.querySelector(".profile__add-button");
// const newCardPopup = document.querySelector("#new-card-popup");
const newCardForm = document.querySelector("#new-card-form");

const cardNameInput = document.querySelector(".popup__input_type_card-name");
const cardLinkInput = document.querySelector(".popup__input_type_url");

// Elementos dos pop-ups
// const closeButtons = document.querySelectorAll(".popup__close");
// const popups = document.querySelectorAll(".popup");

// Funções para abrir e fechar pop-ups
// function openModal(popup) {
//   popup.classList.add("popup_is-opened");
// }

// function closeModal(popup) {
//   popup.classList.remove("popup_is-opened");
// }

// Criar e renderizar os cartões iniciais

// initialCards.forEach((item) => {
//   const card = new Card(item, cardTemplate);
//   const cardElement = card.getView();

//   cardsContainer.append(cardElement);
// });

// PopupWithImage
const imagePopup = new PopupWithImage({
  popupSelector: "#image-popup",
});

imagePopup.setEventListeners();

// Section
let cardsList;

getInitialCards()
  .then((cards) => {
    cardsList = new Section(
      {
        items: cards,
        renderer: (data) => {
          const card = new Card(data, cardTemplate, (imageData) => {
            imagePopup.open(imageData);
          });

          const cardElement = card.getView();
          cardsList.addItem(cardElement);
        },
      },
      ".cards__list",
    );

    cardsList.renderItems();
  })
  .catch((err) => {
    console.error("Erro ao carregar cartões:", err);
  });

// UserInfo
const userInfo = new UserInfo({
  userNameSelector: ".profile__title",
  userAboutSelector: ".profile__description",
});

// ID do utilizador

let currentUserId;

// Elemento da fotografia do perfil
const profileAvatar = document.querySelector(".profile__image");

// Buscar informações do utilizador no servidor
getUserInfo()
  .then((userData) => {
    userInfo.setUserInfo({
      name: userData.name,
      about: userData.about,
    });

    profileAvatar.src = userData.avatar;
    currentUserId = userData._id;
  })
  .catch((err) => {
    console.error("Erro ao carregar informações do utilizador:", err);
  });

// Popup - já foi herdada
// const popup = new Popup({
//   popupSelector: ".popup",
// });

// popup.setEventListeners();

// // PopupWithForm - Criação de perfil
// const editPopup = new PopupWithForm(
//   {
//     popupSelector: "#edit-popup",
//   },
//   (inputValues) => {
//     userInfo.setUserInfo({
//       name: inputValues.name,
//       about: inputValues.description,
//     });
//   },
// );

// editPopup.setEventListeners();

// PopupWithForm - Edição de perfil
const editPopup = new PopupWithForm(
  {
    popupSelector: "#edit-popup",
  },
  (inputValues) => {
    updateUserInfo({
      name: inputValues.name,
      about: inputValues.description,
    })
      .then((updatedUser) => {
        userInfo.setUserInfo({
          name: updatedUser.name,
          about: updatedUser.about,
        });
        editPopup.close();
      })
      .catch((err) => {
        console.error("Erro ao atualizar perfil:", err);
      });
  },
);

// PopupWithForm - Criação de Cartões

const newCardPopup = new PopupWithForm(
  {
    popupSelector: "#new-card-popup",
  },
  (inputValues) => {
    const cardData = {
      name: inputValues["place-name"],
      link: inputValues.link,
    };

    const card = new Card(cardData, "#card-template", (imageData) => {
      imagePopup.open(imageData);
    });

    const cardElement = card.getView();

    cardsList.prependItem(cardElement);
  },
);

newCardPopup.setEventListeners();

// Instâncias de validação dos formulários
const editFormValidator = new FormValidator(validationConfig, editForm);
const newCardFormValidator = new FormValidator(validationConfig, newCardForm);

editFormValidator.setEventListeners();
newCardFormValidator.setEventListeners();

// Abrir pop-up de edição do perfil
editButton.addEventListener("click", () => {
  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;

  editFormValidator.resetValidation();

  editPopup.open();
});

// Abrir pop-up de criação de cartão
addButton.addEventListener("click", () => {
  newCardForm.reset();

  newCardFormValidator.resetValidation();

  newCardPopup.open();
});

// Salvar alterações do perfil
// editForm.addEventListener("submit", (event) => {
//   event.preventDefault();

//   if (!editForm.checkValidity()) {
//     return;
//   }

//   profileTitle.textContent = nameInput.value;
//   profileDescription.textContent = descriptionInput.value;

//   closeModal(editPopup);
// });

// // Criar novo cartão
// newCardForm.addEventListener("submit", (event) => {
//   event.preventDefault();

//   if (!newCardForm.checkValidity()) {
//     return;
//   }

//   const cardData = {
//     name: cardNameInput.value,
//     link: cardLinkInput.value,
//   };

//   const card = new Card(cardData, cardTemplate);
//   const cardElement = card.getView();

//   cardsContainer.prepend(cardElement);

//   newCardForm.reset();
//   newCardFormValidator.resetValidation();

//   closeModal(newCardPopup);
// });
