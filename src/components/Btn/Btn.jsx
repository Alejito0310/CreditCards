import React from 'react'
import "./Btn.css"
import { NavLink, useNavigate } from 'react-router';

  


function Btn() {
  const Nav = useNavigate("/");

  const menuItems = [
  {
    id: 1,
    label: "Analyze",
    icon: "./././imagenes/ic1.png",
    bg: "linear-gradient(135deg, #00C6FF, #0072FF)",
    NavLink: () => Nav("/analyze"),
  },
  {
    id: 2,
    label: "Calendar",
    icon: "./././imagenes/ic2.png",
    bg: "linear-gradient(135deg, #7F00FF, #E100FF)",
  },
  {
    id: 3,
    label: "Document",
    icon: "./././imagenes/ic3.png",
    bg: "linear-gradient(135deg, #211950, #fbff00c0)",
    NavLink: () => Nav("/BankCard"),
  },

  {
    id: 4,
    label: "Collect",
    icon: "./././imagenes/ic4.png",
    bg: "linear-gradient(135deg, #F7971E, #FFD200)",
    NavLink: () => Nav("/Store"),
  },
];

  return (
    <div className='mein'>
        {menuItems.map((item) => (
          <div className='cont'>
            <button className='boton' onClick={item.NavLink} id={item.id} style={{background: item.bg}}>
              <img src={item.icon} alt="" />
            </button>
            <span>{item.label}</span>
          </div>
        ))}
    </div>
  )
}

export default Btn
