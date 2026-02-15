import Heading from "../ui/Heading";
import Row from "../ui/Row";
import DashboardLayout from "../features/dashboard/DashboardLayout.jsx";

function Dashboard() {
    return (
        <>
            <Row type="horizontal">
                <Heading size="lg">Dashboard</Heading>
            </Row>

            <DashboardLayout />
        </>
    );
}

export default Dashboard;
