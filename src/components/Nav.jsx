import React from 'react'
import { NavLink } from 'react-router-dom'
import './Nav.css'

function Nav({children, style}) {
  return (
    <div className='navBox'>
        <ul className='navList' style={style}>
            {children}
        </ul>
    </div>
  )
}

export function List({icon, to, clase}) {
  if (!to) {
    return <li className={clase}>{icon}</li>
  }
  return (
    <>
      <li className={clase}>
        <NavLink to={to}>
            {icon}
        </NavLink>
      </li>
    </>
  )
}


export default Nav


