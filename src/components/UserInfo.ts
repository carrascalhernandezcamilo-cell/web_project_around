
interface UserData {
    name: string;
    about: string;
}

export default class UserInfo {
    private userName: HTMLElement;
    private userAbout: HTMLElement;

    constructor({ userNameSelector, userAboutSelector }: {
        userNameSelector: string;
        userAboutSelector: string;
    }) {
        this.userName = document.querySelector(userNameSelector) as HTMLElement;
        this.userAbout = document.querySelector(userAboutSelector) as HTMLElement;
    }

    getUserInfo(): UserData {
        return {
            name: this.userName.textContent || "",
            about: this.userAbout.textContent || "",
        };
    }

    setUserInfo({ name, about }: UserData): void {
        this.userName.textContent = name;
        this.userAbout.textContent = about;
    }
}
