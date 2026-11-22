export default class UserInfo {
    constructor({ userNameSelector, userAboutSelector }) {
        this.userName = document.querySelector(userNameSelector);
        this.userAbout = document.querySelector(userAboutSelector);
    }
    getUserInfo() {
        return {
            name: this.userName.textContent || "",
            about: this.userAbout.textContent || "",
        };
    }
    setUserInfo({ name, about }) {
        this.userName.textContent = name;
        this.userAbout.textContent = about;
    }
}
