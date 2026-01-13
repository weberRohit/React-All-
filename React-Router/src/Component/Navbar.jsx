import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <div className='flex items-center justify-between p-7 bg-amber-600'>
        <h1 className='text-xl'>Company Logo.</h1>
        <div className='flex items-center gap-7'>
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/service">Service</Link>
            <Link to="/product">Product</Link>
        </div>
    </div>
  )
}

export default Navbar