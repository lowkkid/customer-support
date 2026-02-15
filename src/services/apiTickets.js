import api from "./api.js";
import { handleApiError} from "./api.js";


export async function getTickets({ priorityFilter, categoryFilter, statusFilter, sortBy, pageNumber, pageSize }) {
    try {
        const params = [];

        if (priorityFilter && priorityFilter.value !== "all") {
            params.push(`${priorityFilter.field}=${priorityFilter.value}`);
        }

        if (categoryFilter && categoryFilter.value !== "all") {
            params.push(`${categoryFilter.field}=${categoryFilter.value}`);
        }

        if (statusFilter && statusFilter.value !== "all") {
            params.push(`${statusFilter.field}=${statusFilter.value}`);
        }

        if (sortBy) {
            params.push(`sortField=${sortBy.field}`);
            params.push(`sortDirection=${sortBy.direction.toUpperCase()}`);
        }

        if (pageNumber != null) {
            params.push(`pageNumber=${pageNumber}`);
        }

        if (pageSize) {
            params.push(`pageSize=${pageSize}`);
        }

        const url = `/messages${params.length > 0 ? "?" + params.join("&") : ""}`;

        const res = await api.get(url);

        return {
            data: res.data.content,
            count: res.data.totalElements,
        };
    } catch (err) {
        handleApiError(err);
    }
}

export async function getTicket(id) {
    try {
        const res = await api.get(`/messages/${id}`);
        return res.data;
    } catch (err) {
        handleApiError(err);
    }
}

export async function getStats() {
    try {
        const res = await api.get(`/messages/stats`);
        return res.data;
    } catch (err) {
        handleApiError(err);
    }
}

export async function resolveTicket(id) {
    try {
        const res = await api.patch(`/messages/${id}/resolve`);
        return res.data;
    } catch (err) {
        handleApiError(err);
    }
}