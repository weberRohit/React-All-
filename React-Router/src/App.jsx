import {Routes, Route } from "react-router-dom";

import Navbar from './Component/Navbar'
import Home from './Pages/Home'
import Service from './Pages/Service'
import Contact from "./Pages/Contact";
import Product from "./Pages/Product";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";
import Notfound from "./Pages/Notfound";

function App() {
  return (
    <div className='h-screen bg-zinc-700'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />}/>
        <Route path="/product" element={<Product />}>
        <Route path="men" element={<Men />}/>
        <Route path="women" element={<Women />} />
        <Route path="kids" element={<Kids />}/>
        </Route>

        <Route path='*' element={<Notfound />} />
      </Routes>
    </div>
  )
}

export default App