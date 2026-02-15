import { NavLink } from "react-router-dom";

const base =
  "flex items-center gap-[1.2rem] text-[1.6rem] font-medium px-[2.4rem] py-[1.2rem] transition-all duration-300 [&_svg]:w-[2.4rem] [&_svg]:h-[2.4rem] [&_svg]:transition-all [&_svg]:duration-300 hover:text-grey-800 hover:bg-grey-50 hover:rounded-sm hover:[&_svg]:text-brand-600";

const active =
  "text-grey-800 bg-grey-50 rounded-sm [&_svg]:text-brand-600";

const inactive =
  "text-grey-600 [&_svg]:text-grey-400";

function Link({ children, className, ...props }) {
  return (
    <NavLink
      className={({ isActive }) =>
        `${base} ${isActive ? active : inactive} ${className || ""}`
      }
      {...props}
    >
      {children}
    </NavLink>
  );
}

export default Link;
