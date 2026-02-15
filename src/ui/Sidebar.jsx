function Sidebar({ children }) {
  return (
    <aside className="flex flex-col gap-[3.2rem] bg-grey-0 px-[2.4rem] py-[3.2rem] border-r border-grey-100 row-[1/-1]">
      {children}
    </aside>
  );
}

export default Sidebar;
