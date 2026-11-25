export default class UserInfo {
  constructor({ userNameSelector, userAboutSelector }) {
    this._userNameElement = document.querySelector(userNameSelector);
    this._userAbouElement = document.querySelector(userAboutSelector);
  }

  getUserInfo() {
    return {
      name: this._userNameElement.textContent,
      about: this._userAbouElement.textContent,
    };
  }

  setUserInfo({ name, about }) {
    this._userNameElement.textContent = name;
    this._userAbouElement.textContent = about;
  }
}
