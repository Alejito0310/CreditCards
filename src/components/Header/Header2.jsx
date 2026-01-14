import React from 'react'
import { FaChevronLeft } from "react-icons/fa";
import Header, { Text } from './Header';
import { Disponible } from '../Card/Card';
import Transacciones from '../Transacciones/Transacciones';
import { IoIosArrowDown } from "react-icons/io";
import './Header2.css'
import App from '../../App.jsx';

function Header2() {
  return (
    <>
    <Header>
        <FaChevronLeft color='#ffffff' fontSize={40}/>
        <Text titulo={"Analyze"}/>
        <div></div>
    </Header>

    <div className='con'>
      <div className='c1'>
        <p>Oct - Feb <IoIosArrowDown /></p>
      </div>
      <img className='c2' src="./././imagenes/grafico.png" alt="" />
      <div className='c3'>
        <p>Oct</p>
        <p>Nov</p>
        <p>Dec</p>
        <p>Jan</p>
        <p>Feb</p>
      </div>
    </div>

    <div className='balance'>
      <h3>Total Balance</h3>
      <Disponible disponible={1924.35} />
    </div>

    <Transacciones />

    </>


  )
}

export default Header2
