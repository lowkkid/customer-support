import {useStats} from "./useStats.js";
import Spinner from "../../ui/Spinner.jsx";
import StatsByCategory from "./StatsByCategory.jsx";
import Heading from "../../ui/Heading.jsx";
import UrgencyMeter from "./UrgencyMeter.jsx";

function DashboardLayout() {
    const { stats, isLoading } = useStats();

    if (isLoading) return <Spinner />;

    return (
        <>
            <Heading size={"md"}>
                Active tickets
            </Heading>
            <div className="grid grid-cols-4 gap-6">
                <StatsByCategory byCategory={stats.byCategory} />
            </div>

            <UrgencyMeter byPriority={stats.byPriority} />
        </>
    );
}

export default DashboardLayout;
