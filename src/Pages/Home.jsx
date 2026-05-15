import Navbar from "../Components/Navbar"
import "./Home.css"

function Home(){

    return(
        <>
            <Navbar/>

            <div className="home-container">
                <h1 className="home-title">
                    Hello World, aqui é a home
                </h1>

                <p className="home-text">
                    Bem-vindo ao meu projeto React.
                </p>

       
            </div>
        </>
    )
}

export default Home