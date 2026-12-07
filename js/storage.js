import { DEMO_MODE } from "./api/demo-api.js";
export const BASKET_KEY=DEMO_MODE ? "shopease-demo-basket-v1" : "basket";
export function readFromLS(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export function saveToLS(key,object) {
    localStorage.setItem(key, JSON.stringify(object))
}

