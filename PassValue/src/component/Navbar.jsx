import React from 'react'

function Navbar(props) {
    const changeTheme = ()=>{
        console.log("Theme Changes to ",props.theme);
        props.setTheme("dark")
    }
  return (
    <div>
        
        <button onClick={changeTheme}>Change Theme</button>
    </div>
  )
}

export default Navbar