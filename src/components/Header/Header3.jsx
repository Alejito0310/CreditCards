import React, { useState } from 'react'
import Header, { Imagen, Text } from './Header'
import Card, { Disponible, Tarjeta } from '../Card/Card'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import './Header3.css'

function Header3() {

    const [index, setIndex] = useState(0)

    return (
        <>
            <Header>
                <Text titulo={"Analyze"} />
                <Imagen imagen={"./imagenes/imagen2.png"} />
            </Header>

            <div>
                <p>Balance</p>
                <Disponible disponible={5680.20} />
            </div>
            <br />
            <div className='carrusel'>
                <div className='cardContainer' style={{ transform: `translateX(-${index * 100}%)` }}>
                    
                    <Card >
                        <div></div>
                        <Tarjeta id={"5489 7654 3210 7894"} fecha={"04/24"} />
                    </Card>
                    <Card >
                        <div></div>
                        <Tarjeta id={"5239 7654 3210 7894"} fecha={"04/24"} />
                    </Card>
                    <Card>
                        <div></div>
                        <Tarjeta id={"1949 7654 3210 7894"} fecha={"04/24"} />
                    </Card>
                </div>
            </div>

            <div className="Controls">
                <button onClick={() => setIndex(index -1)} disabled={index === 0}> <IoIosArrowBack/> </button>
                <button onClick={() => setIndex(index +1)} disabled={index === 2}> <IoIosArrowForward/> </button>
            </div>

        </>
    )
}

export default Header3
