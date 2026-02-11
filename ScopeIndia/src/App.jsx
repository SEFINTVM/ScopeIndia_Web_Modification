import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header/Header'
import CareerPart from './Components/CareerPart/CareerPart'
import { Route, Router, Routes } from 'react-router-dom'
import Registration from './Components/Registration/Registration'
import AboutUS from './Components/AboutUS/AboutUS'
import Contact from './Components/Contact/Contact'
import Login from './Components/Login/Login'
import { ToastContainer, toast,Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Course from './Components/Course/Course'
import Dashboard from './Components/Dashboard/Dashboard'
import ProtectedRoute from './Components/ProtectedRoute'



function App() {
  const [logged, setLogged] = useState(localStorage.getItem('isLogged') ==='true')
  


  return (
    <>
    <Header logged={logged} setLogged={setLogged}/>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
      transition={Bounce}
      />
      <Routes>
        
        <Route path="/" element={<CareerPart/>}></Route>
        <Route path='/course' element={<Course/>}></Route>
        <Route path="/registration" element={<Registration/>} />
        <Route path='/AboutUS' element={<AboutUS/>}></Route>
         <Route path='/Contact' element={<Contact/>}></Route>
         <Route path='/Login' element={<Login setLogged={setLogged}/>}></Route>
         <Route path='/Dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}></Route>
         
      </Routes>
    </>
  )
}

export default App
