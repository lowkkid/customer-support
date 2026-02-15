import { cloneElement } from "react";
import { useNavigate } from "react-router-dom";

function Stat({ icon, title, value, color, to }) {
  const navigate = useNavigate();

  return (
    <div
      className="grid grid-cols-[6.4rem_1fr] grid-rows-[auto_auto] gap-x-[1.6rem] gap-y-[0.4rem] rounded-md border border-grey-100 bg-grey-0 p-[1.6rem] transition-colors hover:bg-grey-50"
      style={{ cursor: to ? "pointer" : "default" }}
      onClick={to ? () => navigate(to) : undefined}
    >
      <div
        className="row-span-full flex aspect-square items-center justify-center rounded-full [&>svg]:h-[3.2rem] [&>svg]:w-[3.2rem]"
        style={{
          backgroundColor: `var(--color-${color}-100)`,
        }}
      >
        {icon
          ? cloneElement(icon, {
              style: {
                color: `var(--color-${color}-700)`,
              },
            })
          : null}
      </div>
      <h5 className="self-end text-[1.2rem] font-semibold uppercase tracking-[0.4px] text-grey-500">
        {title}
      </h5>
      <p className="text-[2.4rem] font-medium leading-none">{value}</p>
    </div>
  );
}

export default Stat;
