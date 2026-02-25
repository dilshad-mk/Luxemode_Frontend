
import './App.css'
import { useEffect ,useState } from 'react'
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Pages/Home'
import About from './components/Pages/About'
import Contact from './components/Pages/Contact'
import Signup from './components/Pages/Signup'
import Product_page from './components/Pages/Product_page'
import Login from './components/Pages/Login'
function App() {
  
  return (
    <>
 <Router>
 
   

  <Routes>
    <Route path='/signup' element={<Signup/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/' element={<><Home/> <Navbar/></>}/>
    <Route path='/about' element={<><About/> <Navbar/></>}/>
    <Route path='/contact' element={<><Contact/> <Navbar/></>}/>
    <Route path='/product' element={<> <Product_page/></>}/>
   


  </Routes>
 </Router>
    </>
  )
}

export default App
