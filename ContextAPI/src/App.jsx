
import Button from './component/Button'
import Navbar from './component/Navbar'

function App() {

  return (
    <div className='h-screen bg-black text-white'>
      <Navbar>
         <h1>hello</h1>
         <p>Kya be kaisa hai!</p>
      </Navbar>
      <Button />
     
    </div>
  )
}

export default App