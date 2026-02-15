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
            <Table columns="0.6fr 1fr 2.2fr 1fr 1.3fr 1.1fr 1fr">
                <Table.Header>
                    <div>ID</div>
                    <div>Customer</div>
                    <div>Message</div>
                    <div>Date</div>
                    <div>Priority</div>
                    <div>Category</div>
                    <div>Status</div>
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
