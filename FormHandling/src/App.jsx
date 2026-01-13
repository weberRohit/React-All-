import React from 'react'

function App() {

  const onFormSubmit = (e)=>{
    e.preventDefault();
    console.log("Form Submitted");
    
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        
        onFormSubmit(e);
      }}>
        <input type="text" placeholder='Enter Your Name' />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default App