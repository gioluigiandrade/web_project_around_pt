import Card from "./Card.js";
import FormValidator from "./FormValidator.js";

// Dados iniciais dos cartões
const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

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
const cardsContainer = document.querySelector(".cards__list");

// Elementos do perfil
const editButton = document.querySelector(".profile__edit-button");
const editPopup = document.querySelector("#edit-popup");
const editForm = document.querySelector("#edit-profile-form");

const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

const nameInput = document.querySelector(".popup__input_type_name");
const descriptionInput = document.querySelector(
  ".popup__input_type_description",
);

// Elementos do formulário de novo cartão
const addButton = document.querySelector(".profile__add-button");
const newCardPopup = document.querySelector("#new-card-popup");
const newCardForm = document.querySelector("#new-card-form");

const cardNameInput = document.querySelector(".popup__input_type_card-name");
const cardLinkInput = document.querySelector(".popup__input_type_url");

// Elementos dos pop-ups
const closeButtons = document.querySelectorAll(".popup__close");
const popups = document.querySelectorAll(".popup");

// Funções para abrir e fechar pop-ups
function openModal(popup) {
  popup.classList.add("popup_is-opened");
}

function closeModal(popup) {
  popup.classList.remove("popup_is-opened");
}

// Criar e renderizar os cartões iniciais
initialCards.forEach((item) => {
  const card = new Card(item, cardTemplate);
  const cardElement = card.getView();

  cardsContainer.append(cardElement);
});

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

  openModal(editPopup);
});

// Abrir pop-up de criação de cartão
addButton.addEventListener("click", () => {
  newCardForm.reset();

  newCardFormValidator.resetValidation();

  openModal(newCardPopup);
});

// Salvar alterações do perfil
editForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!editForm.checkValidity()) {
    return;
  }

  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;

  closeModal(editPopup);
});

// Criar novo cartão
newCardForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!newCardForm.checkValidity()) {
    return;
  }

  const cardData = {
    name: cardNameInput.value,
    link: cardLinkInput.value,
  };

  const card = new Card(cardData, cardTemplate);
  const cardElement = card.getView();

  cardsContainer.prepend(cardElement);

  newCardForm.reset();
  newCardFormValidator.resetValidation();

  closeModal(newCardPopup);
});

// Fechar pop-ups pelos botões de fechar
closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const popup = button.closest(".popup");
    closeModal(popup);
  });
});

// Fechar pop-ups ao clicar fora do conteúdo
popups.forEach((popup) => {
  popup.addEventListener("click", (event) => {
    if (event.target === popup) {
      closeModal(popup);
    }
  });
});

// Fechar pop-ups com a tecla Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");

    if (openedPopup) {
      closeModal(openedPopup);
    }
  }
});
