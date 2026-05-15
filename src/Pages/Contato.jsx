import { useState } from "react"
import Navbar from "../Components/Navbar"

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
            <h1>Hello World, aqui é o contato</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name</label>
                <input onChange={(e) => setFormData({...formData, name: e.target.value})} value={formData.name} type="text" name="name" id="name" />
       
                <label htmlFor="email">Email</label>
                <input onChange={(e) => setFormData({...formData, email: e.target.value})} value={formData.email} type="email" name="email" id="email" />

                <button type="submit">Submit</button>
            </form>

            {person.map((person, index) => (
                <div key={index}>
                    <h3>{person.name}</h3>
                    <p>{person.email}</p>
                </div>
            ))}
        </>
    )
}

export default Contato