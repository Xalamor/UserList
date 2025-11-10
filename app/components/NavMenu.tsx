import Link from "next/link";
import "../styles/NavMenu.css"

export default function NavMenu() {
    return(
        <div className="nav-block">
            <Link className="link" href={'/about'}>About Us</Link>
            <Link className="link" href={'/userlist'}>User List</Link>
        </div>
    )
}