import React, { useState } from 'react'
import axios from 'axios'

function App() {
  const [data, setData] = useState([]);
  // const getData = async ()=>{
  //   const response =  await fetch('https://jsonplaceholder.typicode.com/users');
  //   const data = await response.json()
  //   console.log(data); 
  // }

  const getData = async ()=>{
    // const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    // console.log(response.data);

    // using DESTRUCTURING
    //  const {data} = await axios.get('https://jsonplaceholder.typicode.com/users');
    // console.log(data);
    const response = await axios.get('https://picsum.photos/v2/list');
      // console.log(response.data);
      setData(response.data);
    
  }

  return (
    <div>
      <button onClick={getData}>Click me!</button>
     
      {data.map((elem,idx)=>{
        return <div key={idx}>
          <h3>{elem.author},{elem.id}</h3>
        </div>
      })}

    </div>
  )
}

export default App