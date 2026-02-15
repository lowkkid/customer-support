import { createContext, useContext } from "react";

const TableContext = createContext({});
function Table({ columns, children }) {
  return (
    <TableContext.Provider value={{ columns }}>
      <div
        className="border border-grey-200 text-[1.4rem] bg-grey-0 rounded-md overflow-hidden"
        role="table"
      >
        {children}
      </div>
    </TableContext.Provider>
  );
}

function Header({ children }) {
  const context = useContext(TableContext);
  return (
    <header
      role="row"
      className="grid gap-x-[2.4rem] items-center px-[2.4rem] py-[1.6rem] bg-grey-50 border-b border-grey-100 uppercase tracking-[0.4px] font-semibold text-grey-600 transition-none"
      style={{ gridTemplateColumns: context.columns }}
    >
      {children}
    </header>
  );
}

function Row({ children, style, onClick }) {
  const context = useContext(TableContext);

  return (
    <div
      className={`grid gap-x-[2.4rem] items-center px-[2.4rem] py-[1.2rem] transition-none [&:not(:last-child)]:border-b [&:not(:last-child)]:border-grey-100${onClick ? " cursor-pointer hover:bg-grey-50" : ""}`}
      style={{ ...style, gridTemplateColumns: context.columns }}
      role="row"
      onClick={onClick}
    >
      {children}
    </div>
  );
}

function Body({ data, render }) {
  if (!data || data.length === 0) {
    return (
      <section className="my-[0.4rem]">
        <p className="text-[1.6rem] font-medium text-center m-[2.4rem]">
          No data to show at the moment
        </p>
      </section>
    );
  }

  return <section className="my-[0.4rem]">{data.map(render)}</section>;
}

function Footer({ children }) {
  return (
    <footer className="bg-grey-50 flex justify-center p-[1.2rem] empty:hidden">
      {children}
    </footer>
  );
}

Table.Header = Header;
Table.Row = Row;
Table.Body = Body;
Table.Footer = Footer;

export default Table;
