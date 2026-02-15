const typeStyles = {
  blue: "text-blue-700 bg-blue-100",
  green: "text-green-700 bg-green-100",
  silver: "text-grey-600 bg-grey-100",
  red: "text-red-700 bg-red-100",
  yellow: "text-yellow-700 bg-yellow-100",
};

function Tag({ type, children }) {
  return (
    <span
      className={`w-fit uppercase text-[1.1rem] font-semibold py-[0.4rem] px-[1.2rem] rounded-full ${typeStyles[type] || ""}`}
    >
      {children}
    </span>
  );
}

export default Tag;
