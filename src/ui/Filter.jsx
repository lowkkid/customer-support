import { useSearchParams } from "react-router-dom";

function Filter({ filterField, options }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentFilter = searchParams.get(filterField) || options.at(0).value;

  function handleClick(value) {
    searchParams.set(filterField, value);
    if (searchParams.get("page")) {
      searchParams.set("page", 1);
    }
    setSearchParams(searchParams);
  }
  return (
    <div className="border border-grey-100 bg-grey-0 shadow-sm rounded-sm p-[0.3rem] flex gap-[0.3rem]">
      {options.map((option, index) => (
        <FilterButton
          onClick={() => handleClick(option.value)}
          key={index}
          active={currentFilter === option.value}
          disabled={currentFilter === option.value}
        >
          {option.label}
        </FilterButton>
      ))}
    </div>
  );
}

function FilterButton({ active, children, ...props }) {
  return (
    <button
      className={`border-none rounded-sm font-medium text-[1.4rem] py-[0.44rem] px-[0.8rem] whitespace-nowrap transition-all duration-300 ${
        active
          ? "bg-brand-600 text-brand-50"
          : "bg-grey-0 hover:enabled:bg-brand-600 hover:enabled:text-brand-50"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Filter;
