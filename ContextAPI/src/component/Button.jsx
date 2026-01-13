import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

function Button() {
    const [theme,setTheme] = useContext(ThemeDataContext);
    const ChangeTheme = ()=>{
             setTheme("dark")
    }
  return (
    <div>
        <button onClick={ChangeTheme}
        className='bg-amber-600 mt-10 mx-10 px-6 py-3 rounded text-xl cursor-pointer active:bg-red-200'>Change Theme</button>
    </div>
  )
}

export default Button