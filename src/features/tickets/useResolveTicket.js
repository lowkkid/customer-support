import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { resolveTicket as resolveTicketApi } from "../../services/apiTickets.js";
import {useMoveBack} from "../../hooks/useMoveBack.js";

export default function useResolveTicket() {
    const queryClient = useQueryClient();
    const moveBack = useMoveBack();

    const { isLoading: isResolving, mutate: resolveTicket } = useMutation({
        mutationFn: resolveTicketApi,
        onSuccess: () => {
            toast.success("Ticket resolved successfully!");
            queryClient.invalidateQueries({ queryKey: ["tickets"] });
            queryClient.invalidateQueries( { queryKey: ["stats"] });
            moveBack();
        },
        onError: (err) => toast.error(err.message),
    });

    return { isResolving, resolveTicket };
}
