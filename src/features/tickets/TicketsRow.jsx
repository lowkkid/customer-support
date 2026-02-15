import Tag from "../../ui/Tag";
import Table from "../../ui/Table";

function TicketsRow({
  ticket: {
    id,
    customerName,
    category,
    priority,
    createdAt,
    status,
  },
}) {

  const statusToTagName = {
    "UNRESOLVED": "blue",
    "RESOLVED": "silver",
  };

  const priorityToTagName = {
      "HIGH": "red",
      "MEDIUM": "yellow",
      "LOW": "silver"
  }

  return (
    <Table.Row>
      <div className="text-[1.6rem] font-semibold text-grey-600 font-['Sono']">
        {id}
      </div>

      <div className="flex flex-col gap-[0.2rem] [&>span:first-child]:font-medium [&>span:last-child]:text-grey-500 [&>span:last-child]:text-[1.2rem]">
        <span>{customerName}</span>
      </div>

      <div className="flex flex-col gap-[0.2rem] [&>span:first-child]:font-medium [&>span:last-child]:text-grey-500 [&>span:last-child]:text-[1.2rem]">
        <span>
          {createdAt}
        </span>
      </div>

      <Tag type="blue">{category}</Tag>
      <Tag type={priorityToTagName[priority]}>{priority}</Tag>
      <Tag type={statusToTagName[status]}>{status}</Tag>
    </Table.Row>
  );
}

export default TicketsRow;
