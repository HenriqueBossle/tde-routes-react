import Navbar from "../Components/Navbar"
import "./Sobre.css" // <-- IMPORTAÇÃO DO CSS AQUI

function Sobre(){
    return(
        <>
            <Navbar/>
            {/* Div container adicionada aqui */}
            <div className="sobre-container">
                <h1>
                    Sobre o projeto
                </h1>
                <p>
                    Feito com React para estudar routes. {/* Corrigido o typo "Reacr" para "React" */}
                </p>
            </div>
        </>
    )
}

export default Sobre