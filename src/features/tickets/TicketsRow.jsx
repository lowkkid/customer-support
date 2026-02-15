import { useNavigate } from "react-router-dom";
import { HiExclamationTriangle } from "react-icons/hi2";
import Tag from "../../ui/Tag";
import Table from "../../ui/Table";
import { formatDate } from "../../utils/formatDate";

function TicketsRow({
  ticket: {
    id,
    customerName,
    category,
    priority,
    createdAt,
    status,
    messageBody,
  },
}) {

  const navigate = useNavigate();

  const statusToTagName = {
    "UNRESOLVED": "blue",
    "RESOLVED": "silver",
  };

  const priorityToTagName = {
      "HIGH": "red",
      "MEDIUM": "yellow",
      "LOW": "silver"
  }

  const priorityIconColor = {
      "HIGH": "text-red-700",
      "MEDIUM": "text-yellow-700",
  }

  return (
    <Table.Row onClick={() => navigate(`/tickets/${id}`)}>
      <div className="text-[1.6rem] font-semibold text-grey-600 font-['Sono']">
        {id}
      </div>

      <div className="flex flex-col gap-[0.2rem] [&>span:first-child]:font-medium [&>span:last-child]:text-grey-500 [&>span:last-child]:text-[1.2rem]">
        <span>{customerName}</span>
      </div>

      <div className="text-[1.4rem] text-grey-600 overflow-hidden text-ellipsis whitespace-nowrap">
        {messageBody}
      </div>

      <div className="text-[1.4rem] text-grey-500">
        {formatDate(createdAt)}
      </div>

        <div className="flex items-center gap-[0.8rem]">
            {priorityIconColor[priority] && (
                <HiExclamationTriangle className={`w-[2rem] h-[2rem] ${priorityIconColor[priority]}`} />
            )}
            <Tag type={priorityToTagName[priority]}>{priority}</Tag>
        </div>

      <Tag type="green">{category}</Tag>



      <Tag type={statusToTagName[status]}>{status}</Tag>
    </Table.Row>
  );
}

export default TicketsRow;
