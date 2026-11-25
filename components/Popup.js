export default class Popup {
  constructor({ popupSelector }) {
    this._popupElement = document.querySelector(popupSelector);
  }
  open() {
    this._popupElement.classList.add("popup_is-opened");
  }

  close() {
    this._popupElement.classList.remove("popup_is-opened");
  }

  _handleEscClose() {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.close();
      }
    });
  }

  setEventListeners() {
    const closeButton = this._popupElement.querySelector(".popup__close");

    closeButton.addEventListener("click", () => {
      this.close();
    });

    this._popupElement.addEventListener("click", (event) => {
      if (event.target === this._popupElement) {
        this.close();
      }
    });

    this._handleEscClose();
  }
}
