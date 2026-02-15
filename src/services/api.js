import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

export function handleApiError(err) {
    if (typeof err.response?.data === "string") {
        throw new Error(err.response?.data);
    } else {
        throw new Error(err.message);
    }
}

export default api;
