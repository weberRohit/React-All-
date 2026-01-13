import React, { useState } from 'react'





function App() {

  const [inputval, setInputval] = useState('');
  const [details , setDetails]  = useState('');
  const [task , setTask] = useState([]);

  const formHandler = (elem)=>{
        elem.preventDefault();
        console.log("Form Submitted");
        setInputval('');
        setDetails('');
}


  return (
    <div className='w-screen h-screen bg-black text-white flex gap-10'>
    <form onSubmit={(elem)=>{
      formHandler(elem);
      const copyTask = [...task];
      copyTask.push(inputval,details);
      setTask(copyTask);
      console.log(copyTask);
      
    }}
      className='flex flex-col items-center  gap-5  w-1/3 pt-20 px-10'>
      <input type="text" placeholder='Enter Your Name' className='border-1 rounded w-full px-2 font-bold'
        value={inputval}
        onChange={(e)=>{
          setInputval(e.target.value);
          
        }}
      />
      <textarea placeholder='Enter Details' className='border-1 rounded w-full h-30 px-2 font-medium'
                value={details} 
                onChange={(e)=>{
                  setDetails(e.target.value)
                }}
      ></textarea>
      <button className='w-full bg-white text-black px-5 py-2 rounded cursor-pointer active:scale-95'>Submit</button>
    </form>
    <div className=' relative h-50 w-2/3 flex py-20 items-start  gap-10 flex-w'>
     {task.map((elem,idx)=>{
      return <div  key={idx} className='flex justify-between flex-col items-start relative h-50 w-40 rounded-xl px-4 py-4 pb-4 bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP8Fcut9hdck1TEWtIGFlqtlxKCxtf87E6mA&s")] bg-cover text-black'>
            <div>

            <h3 className='font-bold leading-tight text-black'>{elem.inputVal}</h3>
            <p className='mt-2 leading-tight font-medium text-zinc-700'>{elem.details}</p>
            </div>

          </div>
        })}
      
    </div>
    </div>
  )
}

export default App