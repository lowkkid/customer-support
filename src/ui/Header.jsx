import defaultAvatar from "../assets/default-user.jpg";

import DarkModeToggle from "./DarkModeToggle.jsx";
import { HiArrowRightOnRectangle } from "react-icons/hi2";
import ButtonIcon from "./ButtonIcon.jsx";

function Header() {
  return (
    <header className="flex items-center justify-end gap-[1rem] bg-grey-0 px-[4.8rem] py-[1.2rem] border-b border-grey-100">
      <div className="cursor-pointer flex gap-[1.2rem] items-center font-medium text-[1.4rem] text-grey-600">
        <img
          className="block w-[3.6rem] aspect-square object-cover object-center rounded-full outline outline-2 outline-grey-100"
          src={defaultAvatar}
          alt="avatar"
        />
      </div>
      <DarkModeToggle />
      <ButtonIcon>
        <HiArrowRightOnRectangle />
      </ButtonIcon>
    </header>
  );
}

export default Header;
