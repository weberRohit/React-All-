import React, { useState } from 'react'
import Navbar from './component/Navbar'

function App() {
  const [theme, setTheme] = useState("light")
  return (
   <>
   <div>
    <h3>Theme is {theme}</h3>
    <Navbar theme={theme}  setTheme={setTheme}/>
   </div>
   </>
  )
}

export default App