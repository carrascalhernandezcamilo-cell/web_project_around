
import type {
    CardData,
    CardFormData,
    UserData,
    UserFormData,
    AvatarFormData,
} from "../types/api.js";

interface ApiOptions {
    baseUrl: string;
    headers: Record<string, string>;
}

export default class Api {
    private _baseUrl: string;
    private _headers: Record<string, string>;

    constructor(options: ApiOptions) {
        this._baseUrl = options.baseUrl;
        this._headers = options.headers;
    }

    private async _request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const response = await fetch(`${this._baseUrl}${endpoint}`, {
            ...options,
            headers: this._headers,
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        return response.json() as Promise<T>;
    }

    getUserInfo(): Promise<UserData> {
        return this._request<UserData>("/users/me");
    }

    getInitialCards(): Promise<CardData[]> {
        return this._request<CardData[]>("/cards/");
    }

    updateUserInfo(data: UserFormData): Promise<UserData> {
        return this._request<UserData>("/users/me", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }

    addCard(data: CardFormData): Promise<CardData> {
        return this._request<CardData>("/cards/", {
            method: "POST",
            body: JSON.stringify(data),
        });
    }

    deleteCard(cardId: string): Promise<CardData> {
        return this._request<CardData>(`/cards/${cardId}`, {
            method: "DELETE",
        });
    }

    changeLikeCard(
        cardId: string,
        isLiked: boolean
    ): Promise<CardData> {
        return this._request<CardData>(
            `/cards/${cardId}/likes`,
            {
                method: isLiked ? "PUT" : "DELETE",
            }
        );
    }

    updateAvatar(data: AvatarFormData): Promise<UserData> {
        return this._request<UserData>("/users/me/avatar", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
}

export const api = new Api({
    baseUrl: "https://around-api.es.tripleten-services.com/v1",
    headers: {
        authorization: "310ba4df-8b81-46d3-9970-36e37aa5a42a",
        "Content-Type": "application/json",
    },
});