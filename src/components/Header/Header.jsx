import React from 'react'

function Header({children}) {
  return (
    <div>
      <header className='header1'>
        {children}
      </header>
    </div>
  )
}

export function Text({titulo, subtitulo}) {
    return (
        <div className='name'>
        <h1>{titulo}</h1>
        <p>{subtitulo}</p>
       </div>
    )
}
export function Imagen({imagen}) {
    return (
        <img className='img1' src={imagen} alt="" />
    )
}

export default Header
