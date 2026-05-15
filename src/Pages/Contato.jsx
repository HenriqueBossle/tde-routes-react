import { useState } from "react"
import Navbar from "../Components/Navbar"
import "./Contato.css" // <-- IMPORTAÇÃO DO CSS AQUI

function Contato(){

    const [formData, setFormData] = useState({
        name: "", email: ""
    })

    const [person, setPerson] = useState([])

    function handleSubmit(e){
        e.preventDefault()
        
        setPerson([
            ...person, formData
        ])

        setFormData({
            name: "", email: ""
        })
    }

    return(
        <>
            <Navbar/>
            {/* Adicionado uma div container para envelopar e centralizar o conteúdo abaixo da Navbar */}
            <div className="contato-container"> 
                <h1>Contato</h1>
                
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">Name</label>
                    <input onChange={(e) => setFormData({...formData, name: e.target.value})} value={formData.name} type="text" name="name" id="name" />
           
                    <label htmlFor="email">Email</label>
                    <input onChange={(e) => setFormData({...formData, email: e.target.value})} value={formData.email} type="email" name="email" id="email" />

                    <button type="submit">Submit</button>
                </form>

                {/* Adicionado uma div ao redor da lista */}
                <div className="lista-pessoas">
                    {person.map((person, index) => (
                        <div key={index} className="person-card"> {/* Classe adicionada aqui */}
                            <h3>{person.name}</h3>
                            <p>{person.email}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Contato