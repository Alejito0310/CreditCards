import React from 'react'
import Header, { Imagen, Text } from '../Header/Header'
import Card, { Disponible, Tarjeta } from '../Card/Card'
import Btn from '../Btn/Btn.jsx'
import Transacciones from '../Transacciones/Transacciones.jsx'
import Data from '../Data/Data.jsx'


function Pagina1() {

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
  },
  {
    id: 4,
    label: "Collect",
    icon: "./././imagenes/ic4.png",
    bg: "linear-gradient(135deg, #F7971E, #FFD200)",
  },
];

  return (
    <>
      <Header>
        <Text titulo={"Hello,"} subtitulo={"Bryce Turner"} />
        <Imagen imagen={"./imagenes/imagen1.png"} />
      </Header>

      <Card >
        <Disponible disponible={1924.35} />
        <Tarjeta id={"5489 7654 3210 7894"} fecha={"04/24"} />
      </Card>

      <Data />
      <Btn />

      <Transacciones />


    </>
  )
}

export default Pagina1
