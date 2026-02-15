import TicketsRow from "./TicketsRow.jsx";
import Table from "../../ui/Table";
import useTickets from "./useTickets.js";
import Spinner from "../../ui/Spinner.jsx";
import Pagination from "../../ui/Pagination.jsx";

function TicketsTable() {
    const { isLoading, tickets, pageSize, count } = useTickets();

    if (isLoading) return <Spinner />;
    if (!tickets.length) return <p>No tickets could be found.</p>;

    return (
            <Table columns="0.6fr 1.5fr 1fr 1fr 1.4fr 1fr 1fr">
                <Table.Header>
                    <div>ID</div>
                    <div>Customer name</div>
                    <div>Date</div>
                    <div>Category</div>
                    <div>Priority</div>
                    <div>Resolved</div>
                </Table.Header>

                <Table.Body
                    data={tickets}
                    render={(ticket) => (
                        <TicketsRow key={ticket.id} ticket={ticket} />
                    )}
                />
                <Table.Footer>
                    <Pagination pageSize={pageSize} count={count} />
                </Table.Footer>
            </Table>
    );
}

export default TicketsTable;
