import React from 'react'
import './Transacciones.css'

const detalles = [
    {
        logo: "./././imagenes/img1.png",
        name: "Dribbble",
        Date: "13 jan 22",
        money: "-$102,24",
        hour: "3:24 PM"
    },
    {
        logo: "./././imagenes/img2.png",
        name: "Dribbble",
        Date: "13 jan 22",
        money: "-$102,24",
        hour: "3:24 PM"
    },
    {
        logo: "./././imagenes/img3.png",
        name: "Dribbble",
        Date: "13 jan 22",
        money: "-$102,24",
        hour: "3:24 PM"
    },
    {
        logo: "./././imagenes/img4.png",
        name: "Dribbble",
        Date: "13 jan 22",
        money: "-$102,24",
        hour: "3:24 PM"
    }
]

function Transacciones() {
  return (
    <div className='transacciones'>
      <div className='titulo'>
        <h2 className='t2'>Transaction details</h2>
        <div className='z'>
            <p>Ingresos</p>
            <p>Gastos</p>
        </div>
      </div>
        <div className='detalles'>
            {detalles.map((detalle) => (
                <div className='detalle'>
                    <div className='izq'>
                        <img className='imagen' src={detalle.logo} alt={detalle.name} />
                        <div className='sub'>
                            <h3>{detalle.name}</h3>
                            <p>{detalle.Date}</p>
                        </div>
                    </div>
                    <div className='sub'>
                        <h3>{detalle.money}</h3>
                        <p>{detalle.hour}</p>
                    </div>
                </div>
            ))}
        </div>


    </div>
  )
}

export default Transacciones
