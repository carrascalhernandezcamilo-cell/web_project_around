
import type { UserData } from "../types/api.js";

export default class UserInfo {
    private _userName: HTMLElement;
    private _userAbout: HTMLElement;
    private _userAvatar: HTMLImageElement;

    constructor({
        userNameSelector,
        userAboutSelector,
        userAvatarSelector,
    }: {
        userNameSelector: string;
        userAboutSelector: string;
        userAvatarSelector: string;
    }) {
        this._userName = document.querySelector(userNameSelector) as HTMLElement;
        this._userAbout = document.querySelector(userAboutSelector) as HTMLElement;
        this._userAvatar = document.querySelector(userAvatarSelector) as HTMLImageElement;
    }

    public getUserInfo() {
        return {
            name: this._userName.textContent || "",
            about: this._userAbout.textContent || "",
        };
    }

    public setUserInfo(data: UserData): void {
        this._userName.textContent = data.name;
        this._userAbout.textContent = data.about;
        this._userAvatar.src = data.avatar;
    }
}
