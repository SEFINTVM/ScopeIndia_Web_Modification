import React, { useEffect, useState } from 'react'
import HeaderStyle from './Header.module.css'
import CareerPart from '../CareerPart/CareerPart'
import { Link, useLocation ,NavLink} from 'react-router-dom'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Header({logged,setLogged}) {
  const [logBtn,setLogBtn]=useState(true);
  const Navigate=useNavigate()

  const location=useLocation()
  // useEffect(()=>{
  //   const status=localStorage.getItem('isLogged')
  //   if(status==='true'){
  //     setLogBtn(false)
  //   }
  // },[])

  const handleLog=async(e)=>{
      try{
          const res=await fetch('http://localhost:4000/api/logout')
          const data=await res.json();
          console.log(data);

          if(res.ok){
            toast.success('Logged Out Successfully')
            localStorage.removeItem('isLogged')
            setLogged(false)
            Navigate('/Login')
            
            
          }else{
             toast.error('Logout Failed ')
          }
          
      }catch(err){
        toast.error('Something Went Wrong')
        console.error(err);
        
      }
  }


  return (
    <>
      <div className={HeaderStyle.container_header}>
      <img className={HeaderStyle.Logo} src="https://scopeindia.org/images/scopeindia-logo.webp" alt=""  />
      <div className={HeaderStyle.HeaderSideSec}>
        <div><img className={HeaderStyle.GoogleLogo} src="https://scopeindia.org/images/google-rating-scope-india.webp" alt="" /></div>
       
          <ul className={HeaderStyle.NavLinks} type='none'>
            <li ><NavLink to='/' className={({isActive})=>isActive? HeaderStyle.NavActive :HeaderStyle.NavLink} >{location.pathname==='/'?<span>HERO</span>:<span>HEAD</span>}</NavLink></li>
            {logged&&<li><NavLink to="/Dashboard" className={({isActive})=>isActive? HeaderStyle.NavActive :HeaderStyle.NavLink} >DASHBOARD</NavLink></li>}
            <li><NavLink to="/course" className={({isActive})=>isActive?HeaderStyle.NavActive :HeaderStyle.NavLink} >COURSES</NavLink></li>
            {!logged&&<li><NavLink to="/registration" className={HeaderStyle.NavLink1} >REGISTRATION</NavLink></li>}
            <li>PLACEMENTS</li>
            <li ><NavLink to="/AboutUS" className={({isActive})=>isActive?HeaderStyle.NavActive :HeaderStyle.NavLink} >ABOUT US</NavLink></li>
            <li>FAQ</li>
            <li>REVIEWS</li>
            <li><NavLink  to='/Contact'  className={({isActive})=>isActive?HeaderStyle.NavActive :HeaderStyle.NavLink} >CONTACT US</NavLink></li>
            {!logged?<li><NavLink  to='/Login'  className={({isActive})=>isActive?HeaderStyle.NavActive :HeaderStyle.NavLink} >LOGIN</NavLink></li>:
            <li><NavLink  className={({isActive})=>isActive?HeaderStyle.NavActive :HeaderStyle.NavLink} onClick={handleLog} >LOGOUT</NavLink></li>
            }
          </ul>
  
      </div>
    </div>

    
    </>
  )
}     

export default Header