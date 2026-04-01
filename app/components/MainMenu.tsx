'use client'

import { useEffect, useState } from "react";


export default function MainMenu () {
        
    
    const [selectedItem, setSelectedItem] = useState(1);
    const [mainMenuColor, setMainMenuColor] = useState('yellow');
    

    useEffect (() => {
        console.log("Nuevo valor: " , selectedItem);
    }, [selectedItem])
    
    return <div className="main-menu">
        <a 
            href="#"
            onClick={() =>setSelectedItem(1)}
            style={{
                fontWeight: selectedItem === 1 ? 'bold': 'normal', 
                color: selectedItem === 1 ? mainMenuColor: 'black'
            }}
        >
            Inicio
        </a>
        <a href="#" onClick={() =>setSelectedItem(2)} style={{fontWeight: selectedItem === 2 ? 'bold': 'normal',color: selectedItem === 2 ? mainMenuColor: 'black' }}>Producto</a>
        <a href="#" onClick={() =>setSelectedItem(3)} style={{fontWeight: selectedItem === 3 ? 'bold': 'normal', color: selectedItem === 3 ? mainMenuColor: 'black'}}>Quienes somos?</a>
      </div>
}

export function miFuncion() {
    return null;
}
export function otraFuncion(){
    return null;
}

