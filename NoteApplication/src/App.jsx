import React, { useState } from 'react'
import { X } from 'lucide';
import 'remixicon/fonts/remixicon.css'

function App() {

  const [inputVal, setInputVal] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault();
    console.log("Form Submitted");
    // console.log(inputVal,details);
    setInputVal('');
    setDetails('');
    // console.log(task);

  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];
    // console.log(copyTask[idx]);
    copyTask.splice(idx,1)
    setTask(copyTask)
    
  }

  return (
    <div className='bg-black min-h-screen w-full lg:flex text-white'>
      <form className='flex items-start p-10 gap-5 text-2xl flex-col w-1/3 lg:w-1/2'
        onSubmit={(e)=>{
        submitHandler(e);
        const copyTask = [...task];
        copyTask.push({inputVal,details});
        setTask(copyTask)
        console.log(copyTask);
        
        
      }}>

       <h1 className='text-3xl font-bold'>Add Notes</h1>

      {/* PEHLA INPUT HEADING K LIYE */}

        <input type="text" 
        placeholder='Enter Note Heading'
        className='w-full border-1 rounded h-15 outline-none'
        value={inputVal}
        onChange={(e)=>{
          setInputVal(e.target.value);
          
        }}
        />

      {/* DUSRA INPUT/TEXTAREA DETAILS K LIYE */}

        <textarea type="text" 
        placeholder='Enter Details'
        className='w-full border-1 rounded h-30 outline-none'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        />

        <button className='w-full bg-white text-black px-5 py-2 rounded outline-none active:bg-gray-400'>Add Task</button>
       
      </form>

      <div className='p-10  lg:w-1/2 lg:border-l-2'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-full overflow-auto'>
        {task.map(function(elem,idx){
          
          return <div  key={idx} className='flex justify-between flex-col items-start relative h-50 w-40 rounded-xl px-4 py-4 pb-4 bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP8Fcut9hdck1TEWtIGFlqtlxKCxtf87E6mA&s")] bg-cover text-black'>
            <div>

            <h3 className='font-bold leading-tight'>{elem.inputVal}</h3>
            <p className='mt-2 leading-tight font-medium text-zinc-700'>{elem.details}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx);
            }} className='w-full bg-red-500 text-white rounded-md py-1 text-xs font-bold cursor-pointer active:scale-95'>Delete</button>
          </div>
        })}
        
        </div>
      </div>  

    </div>
    
  )
}

export default App