import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../../services/apiTickets.js";
import { useSearchParams } from "react-router-dom";

const PAGE_SIZE = 8;

export default function useTickets() {
    const [searchParams] = useSearchParams();

    const priorityFilterValue = searchParams.get("priority") || "all";
    const priorityFilter = { field: "priority", value: priorityFilterValue };

    const categoryFilterValue = searchParams.get("category") || "all";
    const categoryFilter = { field: "category", value: categoryFilterValue };

    const statusFilterValue = searchParams.get("status") || "UNRESOLVED";
    const statusFilter = { field: "status", value: statusFilterValue };

    const sortByValue = searchParams.get("sortBy") || "createdAt-desc";
    const [sortByField, sortByDirection] = sortByValue.split("-");
    const sortBy = { field: sortByField, direction: sortByDirection };

    const pageNumber = searchParams.get("page")
        ? Number(searchParams.get("page"))
        : 1;
    const pageSize = PAGE_SIZE;

    const { isLoading, data, error } = useQuery({
        queryKey: ["tickets", priorityFilter, categoryFilter, statusFilter, sortBy, pageNumber],
        queryFn: () => getTickets({ priorityFilter, categoryFilter, statusFilter, sortBy, pageNumber, pageSize }),
    });

    const tickets = data?.data || [];
    const count = data?.count || 0;

    return { isLoading, tickets, count, pageSize, error };
}
