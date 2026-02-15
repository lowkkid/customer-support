function Select({ options, type, className, ...props }) {
  return (
    <select
      className={`text-[1.4rem] px-[1.2rem] py-[0.8rem] border border-grey-300 rounded-sm bg-grey-0 font-medium shadow-sm ${
        type === "white" ? "border-grey-100" : ""
      } ${className || ""}`}
      {...props}
    >
      {options.map((option, index) => (
        <option value={option.value} key={index}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default Select;
