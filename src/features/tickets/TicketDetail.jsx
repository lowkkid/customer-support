import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import Tag from "../../ui/Tag";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";
import Spinner from "../../ui/Spinner.jsx";

import { formatDate } from "../../utils/formatDate";
import { useMoveBack } from "../../hooks/useMoveBack";
import { useTicket } from "./useTicket.js";
import useResolveTicket from "./useResolveTicket.js";

function TicketDetail() {
    const { ticket, isLoading, error } = useTicket();
    const { isResolving, resolveTicket } = useResolveTicket();
    const moveBack = useMoveBack();

    if (isLoading) return <Spinner />;
    if (!ticket) return <p>{error?.message || "Ticket not found"}</p>;

    const { id, customerName, category, priority, status, createdAt, message, messageBody } =
        ticket;

    const statusToTagName = {
        UNRESOLVED: "blue",
        RESOLVED: "silver",
    };

    const priorityToTagName = {
        HIGH: "red",
        MEDIUM: "yellow",
        LOW: "silver",
    };

    const isResolved = status === "RESOLVED";

    return (
        <>
            <Row type="horizontal">
                <div className="flex gap-[2.4rem] items-center">
                    <Heading size="lg">Ticket #{id}</Heading>
                    <Tag type={statusToTagName[status]}>{status}</Tag>
                </div>
                <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
            </Row>

            <div className="bg-grey-0 border border-grey-200 rounded-md overflow-hidden">
                <header className="bg-brand-600 text-brand-50 px-[4rem] py-[2rem] flex items-center justify-between text-[1.8rem] font-medium">
                    <span>From: {customerName}</span>
                    <span>{formatDate(createdAt)}</span>
                </header>

                <div className="px-[4rem] py-[3.2rem] flex flex-col gap-[2.4rem]">
                    <div className="flex gap-[1.2rem] items-center">
                        <span className="font-medium text-[1.4rem] text-grey-500 uppercase">
                            Category
                        </span>
                        <Tag type="green">{category}</Tag>
                    </div>

                    <div className="flex gap-[1.2rem] items-center">
                        <span className="font-medium text-[1.4rem] text-grey-500 uppercase">
                            Priority
                        </span>
                        <Tag type={priorityToTagName[priority]}>{priority}</Tag>
                    </div>

                    {message && (
                        <div className="flex flex-col gap-[0.8rem]">
                            <span className="font-medium text-[1.4rem] text-grey-500 uppercase">
                                Message
                            </span>
                            <p className="text-[1.6rem] text-grey-700 leading-[1.8] bg-grey-50 p-[2.4rem] rounded-md border border-grey-100">
                                {message}
                            </p>
                        </div>
                    )}

                    {messageBody && (
                        <div className="flex flex-col gap-[0.8rem]">
                            <span className="font-medium text-[1.4rem] text-grey-500 uppercase">
                                Details
                            </span>
                            <p className="text-[1.6rem] text-grey-700 leading-[1.8] bg-grey-50 p-[2.4rem] rounded-md border border-grey-100 whitespace-pre-wrap">
                                {messageBody}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <ButtonGroup>
                {!isResolved && (
                    <Button
                        onClick={() => resolveTicket(id)}
                        disabled={isResolving}
                    >
                        {isResolving ? "Resolving..." : "Resolve ticket"}
                    </Button>
                )}
                <Button variation="secondary" onClick={moveBack}>
                    Back
                </Button>
            </ButtonGroup>
        </>
    );
}

export default TicketDetail;
