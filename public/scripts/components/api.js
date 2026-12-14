var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export default class Api {
    constructor(options) {
        this._baseUrl = options.baseUrl;
        this._headers = options.headers;
    }
    _request(endpoint_1) {
        return __awaiter(this, arguments, void 0, function* (endpoint, options = {}) {
            const response = yield fetch(`${this._baseUrl}${endpoint}`, Object.assign(Object.assign({}, options), { headers: this._headers }));
            if (!response.ok) {
                throw new Error(`Error: ${response.status}`);
            }
            return response.json();
        });
    }
    getUserInfo() {
        return this._request("/users/me");
    }
    getInitialCards() {
        return this._request("/cards/");
    }
    updateUserInfo(data) {
        return this._request("/users/me", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
    addCard(data) {
        return this._request("/cards/", {
            method: "POST",
            body: JSON.stringify(data),
        });
    }
    deleteCard(cardId) {
        return this._request(`/cards/${cardId}`, {
            method: "DELETE",
        });
    }
    changeLikeCard(cardId, isLiked) {
        return this._request(`/cards/${cardId}/likes`, {
            method: isLiked ? "PUT" : "DELETE",
        });
    }
    updateAvatar(data) {
        return this._request("/users/me/avatar", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
}
export const api = new Api({
    baseUrl: "https://around-api.es.tripleten-services.com/v1",
    headers: {
        authorization: "Bearer YOUR_TOKEN_HERE",
        "Content-Type": "application/json",
    },
});
