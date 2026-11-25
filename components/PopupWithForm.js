import Popup from "./Popup.js";

export default class PopupWithForm extends Popup {
  constructor({ popupSelector }, handleFormSubmit) {
    super({ popupSelector });

    this._form = this._popupElement.querySelector(".popup__form");
    this._handleFormSubmit = handleFormSubmit;
  }

  _getInputValues() {
    const formData = new FormData(this._form);

    return Object.fromEntries(formData.entries());
  }

  setEventListeners() {
    super.setEventListeners();

    this._form.addEventListener("submit", (event) => {
      event.preventDefault();

      const inputValues = this._getInputValues();

      this._handleFormSubmit(inputValues);

      this.close();
    });
  }

  close() {
    this._form.reset();

    super.close();
  }
}
