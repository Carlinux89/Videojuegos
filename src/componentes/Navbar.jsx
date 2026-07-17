import { Link } from "react-router-dom";
import './Navbar.css'

function Navbar() {
    return (
        <nav>
            <span>GameList</span>

            <div>
                <Link to="/">Videojuego</Link>
                <Link to="/nuevo">Nuevo Videojuego</Link>
            </div>
        </nav>
    );
}

export default Navbar;