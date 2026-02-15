import { useQuery } from "@tanstack/react-query";
import { getTicket } from "../../services/apiTickets.js";
import { useParams } from "react-router-dom";

export const useTicket = () => {
    const { id } = useParams();
    const {
        isLoading,
        data: ticket,
        error,
    } = useQuery({
        queryKey: ["ticket", id],
        queryFn: () => getTicket(id),
        retry: false,
    });

    return { isLoading, error, ticket };
};
