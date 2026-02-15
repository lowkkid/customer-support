import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { useSearchParams } from "react-router-dom";

function Pagination({ pageSize, count }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = searchParams.get("page")
    ? Number(searchParams.get("page"))
    : 1;
  const pageCount = Math.ceil(count / pageSize);

  if (pageCount <= 1) return null;

  const nextPage = () => {
    const next = currentPage === pageCount ? currentPage : currentPage + 1;

    searchParams.set("page", next);
    setSearchParams(searchParams);
  };

  const prevPage = () => {
    const prev = currentPage === 1 ? currentPage : currentPage - 1;

    searchParams.set("page", prev);
    setSearchParams(searchParams);
  };

  return (
    <div className="w-full flex items-center justify-between">
      <p className="text-[1.4rem] ml-[0.8rem] [&>span]:font-semibold">
        Showing <span>{(currentPage - 1) * pageSize + 1}</span> to{" "}
        <span>
          {currentPage === pageCount ? count : currentPage * pageSize}
        </span>{" "}
        of {count} results
      </p>

      <div className="flex gap-[0.6rem]">
        <PaginationButton onClick={prevPage} disabled={currentPage === 1}>
          <HiChevronLeft /> <span>Previous</span>
        </PaginationButton>
        <PaginationButton
          onClick={nextPage}
          disabled={currentPage === pageCount}
        >
          <span>Next</span>
          <HiChevronRight />
        </PaginationButton>
      </div>
    </div>
  );
}

function PaginationButton({ active, children, className, ...props }) {
  return (
    <button
      className={`bg-grey-50 text-inherit border-none rounded-sm font-medium text-[1.4rem] flex items-center justify-center gap-[0.4rem] py-[0.6rem] px-[1.2rem] transition-all duration-300 [&>svg]:h-[1.8rem] [&>svg]:w-[1.8rem] [&:has(span:last-child)]:pl-[0.4rem] [&:has(span:first-child)]:pr-[0.4rem] ${
        active
          ? "bg-brand-600 text-brand-50"
          : "hover:enabled:bg-brand-600 hover:enabled:text-brand-50"
      } ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Pagination;
