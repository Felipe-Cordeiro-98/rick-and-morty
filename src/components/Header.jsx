import HeartIcon from "../assets/icons/heart.svg";
import Logo from "../assets/logoA.png";

import IconLink from "./ui/IconLink";
import { Link } from "react-router";

export default function Header() {
    return (
        <header className="flex justify-between items-center px-6 py-4">
            <Link to="/">
                <img className="w-50 h-auto" src={Logo} alt="Rick and Morty" />
            </Link>

            <IconLink icon={HeartIcon} text="Lista de favoritos" to="/" className="bg-primary text-white" />
        </header>
    );
}
