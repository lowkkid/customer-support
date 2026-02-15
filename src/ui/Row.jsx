const typeClasses = {
  horizontal: "flex-row justify-between",
  vertical: "flex-col gap-[1.6rem]",
};

function Row({ type = "vertical", children }) {
  return <div className={`flex ${typeClasses[type]}`}>{children}</div>;
}

export default Row;
