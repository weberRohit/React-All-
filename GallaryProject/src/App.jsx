
import axios from 'axios'
import { useEffect, useState } from 'react';

function App() {

  const [userData, setUserData] = useState([]);
  
  const [index,setIndex] = useState(1);

  

    const getData = async ()=>{
     const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`);
      setUserData(response.data);
    }

    useEffect(function(){
        getData();
    },[index])

  let printData = 'Loading...';
  if(userData.length > 0){
    printData = userData.map(function(elem,idx){
      return <a href={elem.url} target='_blank' key={idx}>
        
             <div className='h-45 w-50 overflow-hidden rounded '>

                  <img src={elem.download_url} alt="" className=' h-full w-full object-cover'/>
            </div>
            <h2 className='text-xl '>{elem.author}</h2>
      </a>
    })
  }  


  return (
    <div className='h-screen bg-black text-white p-4 overflow-auto'>
      <h2 className='text-center text-2xl'>Image Gallary</h2>
      <div className='flex justify-center flex-wrap gap-10 my-10'>

      {printData}
      </div>

      <div className='flex items-center justify-center gap-10'>
        
        <button onClick={()=>{
          if(index>1)
            setIndex(index-1)
          setUserData([]);
        }}
        className='bg-amber-400 px-7 text-black py-2 rounded-xl cursor-pointer active:scale-95'>Prev</button>
        <h3>Page:{index}</h3>
        <button onClick={()=>{
          setIndex(index+1)
          setUserData([])
        }}
        className='bg-amber-400 px-7 text-black py-2 rounded-xl cursor-pointer active:scale-95'>Next</button>
      </div>
    </div>
  )
}

export default App