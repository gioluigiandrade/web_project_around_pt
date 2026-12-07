import {
  getUserInfo,
  getInitialCards,
  updateUserInfo,
  addNewCard,
  likeCard,
  unlikeCard,
  deleteCard,
  updateUserAvatar,
} from "./Api.js";
import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithConfirmation from "../components/PopupWithConfirmation.js";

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

// Elementos do perfil
const editButton = document.querySelector(".profile__edit-button");
const editForm = document.querySelector("#edit-profile-form");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const profileAvatar = document.querySelector(".profile__image");
const nameInput = document.querySelector(".popup__input_type_name");
const descriptionInput = document.querySelector(
  ".popup__input_type_description",
);

// Elementos do avatar
const avatarEditButton = document.querySelector(".profile__avatar-edit-button");
const avatarForm = document.querySelector("#avatar-form");

// Elementos do formulário de novo cartão
const addButton = document.querySelector(".profile__add-button");
const newCardForm = document.querySelector("#new-card-form");

// ID do utilizador e lista de cartões
let currentUserId;
let cardsList;

// UserInfo
const userInfo = new UserInfo({
  userNameSelector: ".profile__title",
  userAboutSelector: ".profile__description",
});

// PopupWithImage
const imagePopup = new PopupWithImage({
  popupSelector: "#image-popup",
});
imagePopup.setEventListeners();

// PopupWithConfirmation (Exclusão de cartão)
const deleteCardPopup = new PopupWithConfirmation({
  popupSelector: "#delete-card-popup",
});
deleteCardPopup.setEventListeners();

// Função auxiliar para criar cartões
function createCard(data) {
  const card = new Card(
    data,
    cardTemplate,
    currentUserId,
    (imageData) => {
      imagePopup.open(imageData);
    },
    (cardId, isLiked, cardInstance) => {
      const request = isLiked ? unlikeCard(cardId) : likeCard(cardId);
      request
        .then((updatedCard) => {
          cardInstance.updateLikes(updatedCard.isLiked);
        })
        .catch((err) => {
          console.error("Erro ao alternar curtida:", err);
        });
    },
    (cardId, cardInstance) => {
      deleteCardPopup.setSubmitAction(() => {
        deleteCard(cardId)
          .then(() => {
            cardInstance.removeCard();
            deleteCardPopup.close();
          })
          .catch((err) => {
            console.error("Erro ao excluir cartão:", err);
          });
      });
      deleteCardPopup.open();
    },
  );

  return card.getView();
}

// Carregar dados do utilizador e cartões iniciais em conjunto
Promise.all([getUserInfo(), getInitialCards()])
  .then(([userData, cards]) => {
    userInfo.setUserInfo({
      name: userData.name,
      about: userData.about,
    });
    profileAvatar.src = userData.avatar;
    currentUserId = userData._id;

    cardsList = new Section(
      {
        items: cards,
        renderer: (data) => {
          const cardElement = createCard(data);
          cardsList.addItem(cardElement);
        },
      },
      ".cards__list",
    );

    cardsList.renderItems();
  })
  .catch((err) => {
    console.error("Erro ao carregar dados iniciais:", err);
  });

// PopupWithForm - Edição de perfil
const editPopup = new PopupWithForm(
  {
    popupSelector: "#edit-popup",
  },
  (inputValues) => {
    editPopup.renderLoading(true);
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
      })
      .finally(() => {
        editPopup.renderLoading(false);
      });
  },
);
editPopup.setEventListeners();

// PopupWithForm - Alterar foto de perfil (Avatar)
const avatarPopup = new PopupWithForm(
  {
    popupSelector: "#avatar-popup",
  },
  (inputValues) => {
    avatarPopup.renderLoading(true);
    updateUserAvatar(inputValues.avatar)
      .then((updatedUser) => {
        profileAvatar.src = updatedUser.avatar;
        avatarPopup.close();
      })
      .catch((err) => {
        console.error("Erro ao atualizar avatar:", err);
      })
      .finally(() => {
        avatarPopup.renderLoading(false);
      });
  },
);
avatarPopup.setEventListeners();

// PopupWithForm - Criação de Cartões
const newCardPopup = new PopupWithForm(
  {
    popupSelector: "#new-card-popup",
  },
  (inputValues) => {
    newCardPopup.renderLoading(true);
    addNewCard({
      name: inputValues["place-name"],
      link: inputValues.link,
    })
      .then((newCardData) => {
        const cardElement = createCard(newCardData);
        cardsList.prependItem(cardElement);
        newCardPopup.close();
      })
      .catch((err) => {
        console.error("Erro ao criar cartão:", err);
      })
      .finally(() => {
        newCardPopup.renderLoading(false);
      });
  },
);
newCardPopup.setEventListeners();

// Instâncias de validação dos formulários
const editFormValidator = new FormValidator(validationConfig, editForm);
const newCardFormValidator = new FormValidator(validationConfig, newCardForm);
const avatarFormValidator = new FormValidator(validationConfig, avatarForm);

editFormValidator.setEventListeners();
newCardFormValidator.setEventListeners();
avatarFormValidator.setEventListeners();

// Abrir pop-up de edição do perfil
editButton.addEventListener("click", () => {
  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;
  editFormValidator.resetValidation();
  editPopup.open();
});

// Abrir pop-up de alterar avatar
avatarEditButton.addEventListener("click", () => {
  avatarForm.reset();
  avatarFormValidator.resetValidation();
  avatarPopup.open();
});

// Abrir pop-up de criação de cartão
addButton.addEventListener("click", () => {
  newCardForm.reset();
  newCardFormValidator.resetValidation();
  newCardPopup.open();
});
