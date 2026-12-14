export default class UserInfo {
    constructor({ userNameSelector, userAboutSelector, userAvatarSelector, }) {
        this._userName = document.querySelector(userNameSelector);
        this._userAbout = document.querySelector(userAboutSelector);
        this._userAvatar = document.querySelector(userAvatarSelector);
    }
    getUserInfo() {
        return {
            name: this._userName.textContent || "",
            about: this._userAbout.textContent || "",
        };
    }
    setUserInfo(data) {
        this._userName.textContent = data.name;
        this._userAbout.textContent = data.about;
        this._userAvatar.src = data.avatar;
    }
}
