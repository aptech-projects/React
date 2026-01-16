import { useState } from 'react'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPAge'
import Contact from './pages/ContactPage'
import { BrowserRouter, Route,Routes } from 'react-router-dom';

function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<HomePage/>}  />
    <Route path='/product' element={<ProductPage/>} />
    <Route path='/contact' element={<Contact/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;