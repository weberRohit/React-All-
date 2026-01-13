import { useEffect, useState } from "react"


// function App() {
//   const [num, setNum] = useState(0);
//   const [num2, setNum2] = useState(50);
//   useEffect(function(){

//     console.log("Use Effect Is Running");
    
//   },[num])

//   return (
//     <>
//     <h1>Num - {num}</h1>
//     <h1>Num2 - {num2}</h1>
//     <button onMouseEnter={()=>{
//       setNum(num + 1)
//     }}
//     onMouseLeave={()=>{
//       setNum2(num2+50)
//     }}
//     >Click me!</button>
//     </>
//   )
// }

// export default App

//ANOTHER EXAMPLE

function App() {
  const  [a, setA] = useState(1)
  const  [b, setB] = useState(1)

const aChanging = ()=>{
  console.log("Value of a is changing");
  
}

const bchanging = ()=>{
  console.log("Value of b is changing");
  
}


useEffect(function(){
  aChanging();
},[a]);

useEffect(function(){
  bchanging();
},[b])

  return (
    <>
    <h1>a = {a}</h1>
    <h1>b = {b}</h1>
    <button 
    onClick={()=>{
      setA(a+1)
    }}>Change a</button>
    <button onClick={()=>{
      setB(b-1)
    }}>Change b</button>
    </>
  )
}

export default App