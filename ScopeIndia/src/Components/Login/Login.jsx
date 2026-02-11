import React, { useEffect, useState } from 'react'
import LoginStyle from './Login.module.css'
import {  useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loading from '../Loading/Loading';

function Login({setLogged}) {
    const Navigate=useNavigate()
    const [OTPS,setOTPS]=useState(['','','',''])
    const [loading,setLoading]=useState(false)
    const [LogData,setLogData]=useState({ email:'', password:'' });
    const [remember,setRemember]=useState(false);
    const [FirstTime,setFirstTime]=useState(true);
    const [hideBtn,setHideBtn]=useState(false);
    const [FirstLogData,setFirstLogData]=useState({
        Femail:'',otp:''
    });
    const [pass,setPass]=useState({
        password:'',
        cpassword:'',
        email:'',
        open:false
    })

    const handleChange=(e)=>{
        const {name,value}=e.target;
        setLogData({...LogData,[name]:value})
    }

    const LogFormSubmit=async(e)=>{
        e.preventDefault();
        console.log(LogData);

        

        try{
            const res=await fetch('http://localhost:4000/api/login',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({...LogData,remember})});
        const data=await res.json();
        console.log(data);
        if(res.ok){
            
            localStorage.setItem('isLogged','true')
            setLogged(true)
            Navigate('/Dashboard')
            toast.success(data.message)
        }else{
            toast.error(data.message)
        }
        }catch(err){
            console.error(err);

        }

    }

    // const handleFirstTimeLogin=async(e)=>{
    //     e.preventDefault();
    //     console.log(FirstLogData);

    //    try{
    //      const resp=await fetch('http://localhost:4000/api/generateotp',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({Femail:FirstLogData.Femail})});
    //     const datas=await resp.json();
    //     console.log(datas);

    //     resp.ok && setHideBtn(true);
    //    }catch(err){
    //     console.error(err);
    //    }


    // }

    const handleFirstTimeLogin = async (e) => {
  e.preventDefault();
//   console.log("First Log Data:", FirstLogData);
        setLoading(true)

    const resp = await fetch('http://localhost:4000/api/generateotp',{method: 'post',credentials: 'include',headers: { 'Content-Type': 'application/json' },body:JSON.stringify({ Femail: FirstLogData.Femail }) });

    const datas = await resp.json();  
    console.log(datas);


   setLoading(false);
    if(resp.ok){
        toast.success(datas.message)
        setHideBtn(true);
    }else{
        toast.error(datas.message)
        if(datas.message.includes('activated')){
            setFirstTime(true); 
        }
    }




};


    const VerifyOTP=async(e)=>{
        e.preventDefault();
        console.log(FirstLogData);
        try{
            const resp=await fetch('http://localhost:4000/api/verify-otp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(FirstLogData)});
            const datas=await resp.json();
            console.log(datas);

            if (resp.ok) {
                toast.success(datas.message);
                setPass(prev => ({ ...prev, email:FirstLogData.Femail,open: true }));
            } else {
                toast.error(datas.message); 
            }

        }catch(err){
            console.error(err);
            toast.error('Server error');
        }

    }

    const setPassWord=async(e)=>{
        e.preventDefault();

        console.log(pass);

        const res=await fetch('http://localhost:4000/api/setPassword',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(pass)});
        const data=await res.json();
        console.log(data);
        if(data.success){
            
            setFirstTime(true);
            setPass({ password:'', cpassword:'', email:'', open:false });
        }else{
            setPass(prev => ({ ...prev, open: true }));

        }


        if (res.ok) {
            toast.success(data.message);

            setFirstTime(true);
            setHideBtn(false);
            setPass({ password:'', cpassword:'', email:'', open:false });
            setFirstLogData({ Femail:'', otp:'' });

        } else {
            toast.error(data.message);
        }   
    }

    const optmanage=(e,i)=>{
        let value=e.target.value
        value = value.replace(/[^0-9]/g, '').slice(0, 1);

        const newOTP=[...OTPS];
        newOTP[i]=value;
        setOTPS(newOTP);

        if(value&&i<3){
            document.getElementById(`o${i + 2}`).focus();
        }
    }

    const Backslash = (e, index) => {
    if (e.key === "Backspace" && !OTPS[index] && index > 0) {
      document.getElementById(`o${index}`).focus();
    }
  };

  useEffect(()=>{
    setFirstLogData(prev=>({
        ...prev,
        otp:OTPS.join('')
    }))
  },[OTPS])

//   const verify=()=>{
//     console.log(FirstLogData.otp);
    
//   }

//   const FinalOtp=OTPS.join('')
// //   setFirstLogData({...FirstLogData,otp:FinalOtp})
//   console.log(FinalOtp);
  

  return (
    <div className={LoginStyle.MainContainer}>
        <div className={LoginStyle.LoginContainer}>
           {FirstTime? <>
                    <h2>Login</h2>
                    <form>
                        <div className={LoginStyle.formGroup}>
                            <label htmlFor="email">Email:</label>
                            <input type="email" id="email" name="email" required style={{width:'100%'}} onChange={handleChange}/>
                        </div>
                        <div className={LoginStyle.formGroup}>
                            <label htmlFor="password">Password:</label>
                            <input type="password" id="password" name="password" required onChange={handleChange}/>
                        </div>
                        <div className={LoginStyle.Remember}><input type="checkbox" id='remember' name='remember' onChange={()=>setRemember(!remember)} /> <label htmlFor="">Remember Me?</label></div>
                        <button type="submit" className={LoginStyle.loginButton} onClick={LogFormSubmit}>Login</button>
                        <a href="" onClick={(e)=>{e.preventDefault();setFirstTime(!FirstTime)}}>First Time Login</a>
                    </form>
                </>: !pass.open&&

            <form className={LoginStyle.FirstTimeForm}>
                <div className={LoginStyle.FirstLogEmail}>
                    <label htmlFor="Femail">Email:</label>
                    <input type="email" name='Femail' id='Femail' onChange={(e)=>setFirstLogData({...FirstLogData,Femail:e.target.value})} />
                </div>
                {!hideBtn && <button type="button" onClick={handleFirstTimeLogin} style={{textAlign:'center',display:'flex',justifyContent:'center'}}>{loading? <Loading/>:<p>Generate OTP</p>}</button>}
                {/* <div style={{textAlign:'center',display:'flex',justifyContent:'center'}}></div> */}
                <div className={LoginStyle.FirstLogOTP}>
                    <label htmlFor="otp">Enter OTP:</label>
                    {/* <input type="text" name='otp' id='otp' onChange={(e)=>setFirstLogData({...FirstLogData,otp:e.target.value})}/> */}
                    <div className={LoginStyle.otpcontainer}>
                        <input type="text" maxLength="1" pattern='[0-9]*' inputMode='numeric' value={OTPS[0]} name='o1' id='o1' className={LoginStyle.otpin} onChange={(e)=>optmanage(e,0)} onKeyDown={(e)=>Backslash(e,0)}/>
                        <input type="text" maxLength="1" pattern='[0-9]*' inputMode='numeric' value={OTPS[1]} name='o2' id='o2' className={LoginStyle.otpin} onChange={(e)=>optmanage(e,1)} onKeyDown={(e)=>Backslash(e,1)}/>
                        <input type="text" maxLength="1"  pattern='[0-9]*' inputMode='numeric' value={OTPS[2]} name='o3' id='o3' className={LoginStyle.otpin} onChange={(e)=>optmanage(e,2)} onKeyDown={(e)=>Backslash(e,2)}/>
                        <input type="text" maxLength="1" pattern='[0-9]*' inputMode='numeric' value={OTPS[3]} name='o4' id='o4' className={LoginStyle.otpin} onChange={(e)=>optmanage(e,3)} onKeyDown={(e)=>Backslash(e,3)}/>
                    </div>
                </div>
                <button type="button" onClick={VerifyOTP }>Verify OTP</button>
            </form>}

            {
                pass.open&&

                <form className={LoginStyle.setPass}>
                <h2>Set Password</h2>
                <div className={LoginStyle.FirstLogEmail}>
                    <label htmlFor="Femail">Email:</label>
                    <input type="email" name='Femail' id='Femail' value={pass.email} readOnly />
                </div>
                <div className={LoginStyle.Pass}>
                    <label htmlFor="Femail">Password:</label>
                    <input type="password" name='password' id='password' onChange={(e)=>setPass({...pass,password:e.target.value})}/>
                </div>
                <div className={LoginStyle.CPass}>
                    <label htmlFor="otp">Confirm Password:</label>
                    <input type="password" name='cpassword' id='cpassword' onChange={(e)=>setPass({...pass,cpassword:e.target.value})} />
                </div>
                <button type="button" onClick={setPassWord}>Submit</button>
            </form>
            }
        </div>
    </div>
  )
}

export default Login