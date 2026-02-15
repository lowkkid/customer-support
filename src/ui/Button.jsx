import { Link } from "react-router-dom";

const base = "border-none rounded-sm shadow-sm cursor-pointer";

const sizes = {
  small: "text-[1.2rem] px-[0.8rem] py-[0.4rem] uppercase font-semibold text-center",
  medium: "text-[1.4rem] px-[1.6rem] py-[1.2rem] font-medium",
  large: "text-[1.6rem] px-[2.4rem] py-[1.2rem] font-medium",
};

const variations = {
  primary: "text-brand-50 bg-brand-600 hover:bg-brand-700",
  secondary:
    "text-grey-600 bg-grey-0 border border-grey-200 hover:bg-grey-50",
  danger: "text-red-100 bg-red-700 hover:bg-red-800",
};

function Button({
  size = "medium",
  variation = "primary",
  children,
  isLink = false,
  ...props
}) {
  const className = `${base} ${sizes[size]} ${variations[variation]}`;

  if (isLink) {
    return (
      <Link className={className} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

export default Button;
