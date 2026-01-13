import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'



function Nav2() {
    const [theme,setTheme] = useContext(ThemeDataContext);
  return (
    <div className='flex items-center justify-center gap-10'>
        <a href="#"><h4>Home</h4></a>
        <a href="#"><h4>Contact</h4></a>
        <a href="#"><h4>Product</h4></a>
        <a href="#"><h4>Services</h4></a>
        <a href="#"><h4>About</h4></a>
        <a href="#"><h4>{theme}</h4></a>
        
    </div>
  )
}

export default Nav2