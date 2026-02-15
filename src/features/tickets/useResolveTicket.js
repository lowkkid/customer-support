import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { resolveTicket as resolveTicketApi } from "../../services/apiTickets.js";
import {useNavigate} from "react-router-dom";

export default function useResolveTicket() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { isLoading: isResolving, mutate: resolveTicket } = useMutation({
        mutationFn: resolveTicketApi,
        onSuccess: () => {
            toast.success("Ticket resolved successfully!");
            queryClient.invalidateQueries({ queryKey: ["tickets"] });
            navigate("/tickets");
        },
        onError: (err) => toast.error(err.message),
    });

    return { isResolving, resolveTicket };
}
