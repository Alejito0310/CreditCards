import './App.css'
import { Route, Routes } from 'react-router-dom'
import Pagina1 from './components/carpetadelapagina1/Pagina1'
import Header2 from './components/Header/Header2'
import Header3 from './components/Header/Header3'
import { CiHome, CiBookmark , CiCirclePlus, CiBellOn, CiFaceSmile } from "react-icons/ci";
import Nav, { List } from './components/Nav.jsx'

function App() {
const array = [
  {
    id: 1,
    to: '/',
    icon: <CiHome />,
    clase: 'Pag'
  },
  {
    id: 2,
    to: '/analyze',
    icon: <CiBookmark />,
    clase: 'Pag'
  },
  {
    id: 3,
    to: '',
    icon: <CiCirclePlus />,
    clase: 'otro'
  },
  {
    id: 4,
    to: '/BankCard',
    icon: <CiBellOn />,
    clase: 'Pag'
  },
  {
    id: 5,
    to: '/Store',
    icon: <CiFaceSmile />,
    clase: 'Pag'
  },
]

  return (
    <>
      <Routes>
        <Route path='/' element={<Pagina1/>} />
        <Route path='/analyze' element={<Header2/>} />
        <Route path='/BankCard' element={<Header3/>} />
        {/* <Route path='/calendar' element={<Calendar />} />
        <Route path='/document' element={<Document />} />
        <Route path='/Collect' element={<Collect />} /> */}
      </Routes>
        <Nav>
          {array.map((item) => (
            <List
              key={item.id}
              to={item.to}
              icon={item.icon}
              clase={item.clase}
            />
          ))}
        </Nav>
    </>
  )
}

export default App
