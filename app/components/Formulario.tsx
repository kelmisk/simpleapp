'use client'

import { useState } from "react"



export default function Formulario(){
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    return <div className="formulario">
        <form >
        <input type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} required/>
        <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>

        <input type="submit" />

        </form>
        
        </div>
}