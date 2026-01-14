import React from 'react'
import '../Styles.css'

function Card({children}) {
  return (
    <div className='card1'>
      {children}
    </div>
  )
}

export function Disponible({ disponible }) {
    return (
    <>
      <h1 className='t1'>$ {disponible}</h1>
    </>
    )
}

export function Tarjeta({ id, fecha }) {
    return (
        <>
        <div className='img'><img src="././imagenes/Nose.png" alt="" /></div>
        <div className='n'>
        
            <div className='n2'>
                <h2>{id}</h2>
                <p>{fecha}</p>
            </div>
            <img className='img2' src="././imagenes/Mastercard.png" alt="" />
        </div>
        </>
    )
}
export default Card
