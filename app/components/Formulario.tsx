'use client'

import { useEffect, useEffectEvent, useState } from "react"



export default function Formulario(){
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const onClickForm = () => {
        console.log("hOLA");
    }

    // HACER VALIDACIONES DE SI ESTAN RELLENADOS LOS CAMPOS SI SI PUES SI ENVIA.
    // POR DEFECTO EL DIV ESTA OCULTO, SI COMPLETO LOS CAMPOS Y AL ENVIAR SI HAY ERROR QUE NO ES VALIDO O NO ESTA RELLENO SE MUESTRA EL DIV.
    useEffect(() => {
        console.log("NAME : ", name, "EMAIL : " , email);
    }, [name, email])

    return <div className="formulario">
        
        <input type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)}/>
        <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>

        <button onClick={onClickForm}>Enviar</button>
        <div>
            Error en el formulario
        </div>
        
        
        </div>
}

