import { Link } from "react-router-dom";
import "./Header.css"

const Header = () => {
    return (
        <header className="header">
            <Link className="linkReg" to="/">Registration</Link>
            <Link className="link" to="/LogIn">LogIn</Link>
            <Link className="link" to="/PostPage">Posts</Link>
        </header>
    )
}
export default Header;