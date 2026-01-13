import React from 'react'

function Card(props) {
    console.log(props);
    
  return (
    <>
    <div className='parent'>
      <div className="card">
        <img src={props.img} alt="" />
      <h1>{props.userName}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. ---{props.age}</p>
      <button>Click me</button>
      </div>
    </div>
    </>
  )
}

export default Card