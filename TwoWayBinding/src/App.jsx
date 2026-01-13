import React, { useState } from 'react'

const [title, setTitle] = useState('');

function App() {
  const onFormSubmit = (e)=>{
    e.preventDefault()
    console.log("Form Submitted by",title);
    setTitle('');
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        onFormSubmit(e);
      }}>
        <input type="text" 
        placeholder='Enter Your Name'
        value={title}
        onChange={(e)=>{
        setTitle(e.target.value);
          
        }} />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App