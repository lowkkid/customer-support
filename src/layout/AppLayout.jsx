import { Outlet } from "react-router-dom";
import Sidebar from "../ui/Sidebar";
import Header from "../ui/Header";
import MainNav from "../ui/MainNav.jsx";
import Link from "../ui/Link.jsx";
import {
    HiOutlineHome,
} from "react-icons/hi2";
import {HiOutlineMail} from "react-icons/hi";

function AppLayout() {
    return (
        <div className="grid grid-cols-[26rem_1fr] grid-rows-[auto_1fr] h-screen">
            <Header />
            <Sidebar>
                <Link className="text-center flex items-center justify-center" to="/">
                    <img className="transition-transform duration-300 ease-in-out h-[9.6rem] w-auto" src={"/logo.svg"} alt="Logo" />
                </Link>
                <MainNav>
                    <li>
                        <Link to="/dashboard">
                            <HiOutlineHome />
                            <span>Home</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/tickets">
                            <HiOutlineMail />
                            <span>Tickets</span>
                        </Link>
                    </li>
                </MainNav>
            </Sidebar>
            <main className="bg-grey-50 p-[4rem_4.8rem_6.4rem] overflow-y-scroll overflow-x-auto scrollbar-[var(--color-grey-400)] scrollbar-track-[var(--color-grey-50)]">
                <div className="max-w-[120rem] mx-auto flex flex-col gap-[3.2rem]">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default AppLayout;
