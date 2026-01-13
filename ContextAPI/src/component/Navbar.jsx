import Nav2 from './Nav2'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

function Navbar() {
    const [theme] = useContext(ThemeDataContext);
    console.log(theme);
    
  return (
    <div className={`bg-${theme} flex items-center justify-between p-5 bg-red-300`}>
        <h3>company Logo</h3>
        <Nav2/>
    </div>
  )
}

export default Navbar