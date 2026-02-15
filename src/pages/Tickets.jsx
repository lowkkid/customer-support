import Heading from "../ui/Heading";
import Row from "../ui/Row";
import TicketsTableOperation from "../features/tickets/TicketsTableOperation.jsx";
import TicketsTable from "../features/tickets/TicketsTable.jsx";

function Tickets() {
    return (
        <>
            <Row>
                <Heading size="lg">Tickets</Heading>
                <TicketsTableOperation />
            </Row>

            <TicketsTable />
        </>
    );
}

export default Tickets;
