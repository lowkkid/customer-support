import SortBy from "../../ui/SortBy";
import Filter from "../../ui/Filter";
import TableOperations from "../../ui/TableOperations";
import Checkbox from "../../ui/Checkbox.jsx";

function TicketsTableOperation() {
    return (
        <TableOperations>
            <Filter
                filterField="priority"
                options={[
                    { value: "all", label: "All" },
                    { value: "HIGH", label: "High" },
                    { value: "MEDIUM", label: "Medium" },
                    { value: "LOW", label: "low" },
                ]}
            />
            <Filter
                filterField="category"
                options={[
                    { value: "all", label: "All" },
                    { value: "BUG", label: "Bug" },
                    { value: "BILLING", label: "Billing" },
                    { value: "FEATURE_REQUEST", label: "Feature request" },
                    { value: "GENERAL", label: "General" },
                ]}
            />

            <Filter
                filterField="status"
                options={[
                    { value: "all", label: "All" },
                    { value: "RESOLVED", label: "Resolved" },
                    { value: "UNRESOLVED", label: "Unresolved" },
                ]}
            />

            <SortBy
                options={[
                    { value: "createdAt-desc", label: "Sort by date (recent first)" },
                    { value: "createdAt-asc", label: "Sort by date (earlier first)" },
                    {
                        value: "priority-desc",
                        label: "Sort by priority (higher priority ones first)",
                    },
                    { value: "priority-asc", label: "Sort by priority (lower priority ones first)" },
                ]}
            />
        </TableOperations>
    );
}

export default TicketsTableOperation;
