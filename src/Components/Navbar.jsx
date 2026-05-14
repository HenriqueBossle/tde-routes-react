import { Link } from "react-router-dom"

function Navbar(){
    return(
        <>
        <header>
            <nav>
                <Link to="/" >INicio</Link>
                <Link to="/contato" >Contato</Link>
                <Link to="/sobre" >Sobre</Link>
            </nav>
        </header>
        </>
    )
}

export default Navbar