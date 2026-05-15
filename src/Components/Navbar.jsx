import { Link } from "react-router-dom"
import "./Navbar.css"

function Navbar(){
    return(
        <header className="navbar">
            <nav className="navbar__inner">
                <Link to="/">Início</Link>
                <Link to="/contato">Contato</Link>
                <Link to="/sobre">Sobre</Link>
            </nav>
        </header>
    )
}

export default Navbar