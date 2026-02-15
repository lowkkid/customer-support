const tagMap = {
  lg: "h1",
  md: "h2",
  sm: "h3",
};

const sizeClasses = {
  lg: "text-[3rem] font-semibold",
  md: "text-[2rem] font-semibold",
  sm: "text-[2rem] font-medium",
  xs: "text-[3rem] font-semibold text-center",
};

function Heading({ size, children, ...props }) {
  const Tag = tagMap[size] || "h3";

  return (
    <Tag className={`leading-[1.4] ${sizeClasses[size] || ""}`} {...props}>
      {children}
    </Tag>
  );
}

export default Heading;
