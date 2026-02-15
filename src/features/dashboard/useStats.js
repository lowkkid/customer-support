import { useQuery } from "@tanstack/react-query";
import { getStats } from "../../services/apiTickets.js";

export const useStats = () => {
    const {
        isLoading,
        data: stats,
        error,
    } = useQuery({
        queryKey: ["stats"],
        queryFn: getStats,
        retry: false,
    });

    return { isLoading, error, stats };
};
