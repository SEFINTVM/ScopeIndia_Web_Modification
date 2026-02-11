import React, { use, useEffect, useState } from 'react'
import DashStyle from './Dashboard.module.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Loading from '../Loading/Loading';

function Dashboard() {
    const [ECourse,setECourse]=useState([])
    const [OTPS,setOTPS]=useState(['','','',''])
    const [course,setCourse]=useState([])
    const [category,setCategory]=useState([])
    const [ProfileSet,setProfileSet]=useState(true)
    const [activeModal, setActiveModal] = useState("");
    const [hide,setHide]=useState(true)
    // const [otp,setOtp]=useState('')
    const [HardOpData,setHardOpData]=useState({
        profilePic:'',
        newPassword:'',
        oldPassword:'',
        newEmail:'',
        oldEmail:'',
        AnCourse:''

    }) 

    const Navigate=useNavigate()
    const [user,setUser]=useState([])
    const [UpForm,setUpForm]=useState({
        FullName:"",
        DateOfBirth:"",
        Gender:"",
        Education:"",
        guardian:"",
        guardianOccupation:"",
        guardianPhone:"",
        Course:"",
        Mode:"",
        location:"",
        Timing:"",
        address:"",
        Country:"",
        states:"",
        city:"",
        pincode:"",
   
    })
    const navigate=useNavigate()

    useEffect(()=>{
        const fetchFun= async()=>{
            const res=await fetch('http://localhost:4000/api/me',{credentials:'include'})

            if (res.status === 401) {
                localStorage.removeItem("isLogged"); // clear fake state
                navigate("/login");
                return;
            }
            
            const data=await res.json()
            setUser(data)

            setUpForm({
                FullName: data.FullName || "",
                DateOfBirth: data.DateOfBirth || "",
                Gender: data.Gender || "",
                Education: data.Education || "",
                guardian: data.guardian || "",
                guardianOccupation: data.guardianOccupation || "",
                guardianPhone: data.guardianPhone || "",
                Course: data.Course || "",
                Mode: data.Mode || "",
                location: data.location || "",
                Timing: data.Timing || "",
                address: data.address || "",
                Country: data.Country || "",
                states: data.states || "",
                city: data.city || "",
                pincode: data.pincode || ""
            });
            

            if(!res.ok) navigate('/Login')
        }
        const fetchCourse=async()=>{
                try{
                    const res=await fetch('http://localhost:4000/api/courses',{method:'GET'});
                    const data=await res.json();
                    setCourse(data);
    
                     const Catres=await fetch('http://localhost:4000/api/category',{method:'GET'});
                    const Catdata=await Catres.json();
                    setCategory(Catdata);
                }catch(err){
                    console.error(err);
                    toast.error('Error fetching courses');
                }
            }

    fetchCourse();
    fetchFun();

    },[])

    const hadleChange=(e)=>{
        setUpForm({...UpForm,[e.target.name]:e.target.value})
    }

    const EditFormSubmit=async(e)=>{
        e.preventDefault();
        

        if(!UpForm){
            toast.error('Please Fill required fields');
            return;
        }

        try{
            const res=await fetch('http://localhost:4000/api/update',{method:'PUT',credentials:'include',headers: {'Content-Type': 'application/json'},body:JSON.stringify(UpForm)})
            const data=await res.json()

            if(res.ok){
                
                Navigate('/Dashboard')
                window.location.reload();
                toast.success(data.message)
            }else{
                toast.error(data.message)
            }

        }catch(err){
            console.error(err);

            
        }
    }


    //Profile Pictue Upload Section =>

        const hardOpChange=(e)=>{
            if(e.target.type === 'file') {
                setHardOpData({ ...HardOpData, [e.target.name]: e.target.files[0] }); // important: files[0]
            } else {
                setHardOpData({ ...HardOpData, [e.target.name]: e.target.value });
            }
        }
        const handleProfilePic=async(e)=>{
            e.preventDefault();
            if(!HardOpData.profilePic){
                toast.error('please choose file')
            }

            const formData = new FormData();
            formData.append("profilePic", HardOpData.profilePic);


            const res=await fetch('http://localhost:4000/api/picture',{method:'POST',credentials:'include',body:formData})
            const data=await res.json();
            if(!res.ok){
                toast.error(data.message)
            }else{
                toast.success('Profile Updated successfully')
                setHardOpData({...HardOpData,profilePic:''})
                window.location.reload();
                setActiveModal('')

            }

        }

        const handlePasswordChange=async(e)=>{
            e.preventDefault();

            try{
                const {newPassword,oldPassword}=HardOpData;
                const res=await fetch('http://localhost:4000/api/pass',{method:'POST',credentials:'include',headers: { 'Content-Type': 'application/json' },body:JSON.stringify({newPassword,oldPassword})})
                const data=await res.json()
                if(!res.ok){
                    toast.error(data.message)
                }else{
                    toast.success(data.message)
                    setHardOpData({...HardOpData,newPassword:'',oldPassword:''})
                    setActiveModal('')
                }
            }catch(err){
                console.error(err);
                toast.error('Somthing went wrong')
                
            }
        }
        //Email Changing section
        

        const EmailVerify=async(e)=>{
             e.preventDefault();
             const temp={
                newEmail:HardOpData.newEmail,
                otp:finalOTP
             }
             console.log(finalOTP);
             

             try {
                const res=await fetch('http://localhost:4000/api/verifuEm',{method:'POST',credentials:'include',headers: { 'Content-Type': 'application/json' },body:JSON.stringify(temp)});
                const data=await res.json()

                if(!res.ok){
                    toast.error(data.message)
                }else{
                    toast.success(data.message)
                    setActiveModal('')
                }
                setOTPS(['','','',''])
             } catch (error) {
                
             }
        }

        const EmailOtp=async(e)=>{
            e.preventDefault();
            
            setHide(false);

            const payload={
                oldEmail:user.email,
                newEmail:HardOpData.newEmail
            }
            console.log(payload.oldEmail, payload.newEmail);
            if (!payload.oldEmail || !payload.newEmail) {
                toast.error("Required fields missing");
                setHide(true)
                return;
            }
            try{
                
                

                const res=await fetch('http://localhost:4000/api/EmOTP',{method:'POST',credentials:'include',headers: { 'Content-Type': 'application/json' },body:JSON.stringify(payload)});
                const data=await res.json()

                if(!res.ok){
                    toast.error(data.message);
                    setHide(true)
                }else{
                    setHide(true)
                    toast.success(data.message)
                }
            }catch(err){
                console.error(err);
                toast.error('Somthing Went Wrong')
                
            }
        }


        //Enroll Courese section

        const handleCourseEnroll=async(e)=>{
            e.preventDefault();
            setHide(false)
            if(!HardOpData.AnCourse){
                toast.error('Please Select Course')
                setHide(true)
            }
            try{
                const res=await fetch('http://localhost:4000/api/Enroll',{method:'POST',credentials:'include',headers: { 'Content-Type': 'application/json' },body:JSON.stringify({EnCourse:HardOpData.AnCourse})})
                const data=await res.json()

                if(!res.ok){
                    toast.error(data.message)
                    setHide(true)
                }else{
                    toast.success(data.message)
                    setECourse(data.Course)
                    setHide(true)
                    setActiveModal('')
                    window.location.reload()
                }
            }catch(err){
                console.error(err);
                toast.error('Server Error , Try Again')
                setHide(true)
            }
        }

        //OTP Manage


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
          
          let finalOTP=OTPS.join('')
         
          

  return (
    <div className={DashStyle.Main}>
        
        <div className={`${DashStyle.Container} ${activeModal ? DashStyle.blurBg : ""}`}>
        <div className={DashStyle.Container}>
            <div className={DashStyle.HeadSec}>
                <span>{user.FullName}</span>
                {
                    user.profile?<img src={`http://localhost:4000/upload/${user.profile}`} alt="" /> :user.Gender==='Male'?<img src="/AAAA.jpg" alt="" /> :<img src="/GGG.jpg" alt="" /> 

                }
            </div>
            <div className={DashStyle.BodySec} >
                <div className={DashStyle.Service}>
                    <button onClick={()=>setProfileSet(true)}>View Profile</button>
                    <button onClick={()=>setProfileSet(false)}>Profile Update</button>
                    <button onClick={() => setActiveModal("password")}>Password Change</button>
                    <button onClick={() => setActiveModal("email")}>Email Change</button>
                    <button onClick={() => setActiveModal("course")}>Enroll Course</button>
                    <button  onClick={() => setActiveModal("profilePic")}>Profile Picture Add</button>
                </div>

                <div className={DashStyle.UserInfo}>
                    {ProfileSet?<div className={DashStyle.Info}>
                        <div className={DashStyle.field}>
                            <label>Full Name</label>
                            <input type="text" value={user.FullName} name="FullName" id="" readOnly />
                         </div>
                         <div className={DashStyle.field}>
                            <label>Date Of Birth</label>
                        <input type="text" value={user.DateOfBirth} name="DateOfBirth" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Gender</label>
                        <input type="text" value={user.Gender} name="Gender" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Education</label>
                        <input type="text" value={user.Education} name="Education" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Phone</label>
                        <input type="text" value={user.phone} name="phone" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Email</label>
                        <input type="text" value={user.email} name="email" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Guardian</label>
                        <input type="text" value={user.guardian} name="guardian" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Guardian Occupation</label>
                        <input type="text" value={user.guardianOccupation} name="guardianOccupation" id="" readOnly />
                        </div>
                        <div className={DashStyle.field}>
                            <label>Guardian Phone</label>
                        <input type="text" value={user.guardianPhone} name="guardianPhone" id="" readOnly/>
                        </div>
                       
                        <div className={DashStyle.field}>
                            <label>Mode</label>
                        <input type="text" value={user.Mode} name="Mode" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>location</label>
                        <input type="text" value={user.location} name="location" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Timing</label>
                        <input type="text" value={user.Timing} name="Timing" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Address</label>
                        <input type="text" value={user.address} name="address" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>Country</label>

                        <input type="text" value={user.Country} name="Country" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>states</label>
                        <input type="text" value={user.states} name="states" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>city</label>
                        <input type="text" value={user.city} name="city" id="" readOnly/>
                        </div>
                        <div className={DashStyle.field}>
                            <label>pincode</label>
                        <input type="text" value={user.pincode} name="pincode" id="" readOnly/>
                        </div>
                            
                            
                    </div>:
                        <div className={DashStyle.ProEdit}>
                            <form onSubmit={EditFormSubmit}>
                            <div className={DashStyle.Info}>
                                    
                                        <div className={DashStyle.field}>
                                        <label>Full Name</label>
                                        <input type="text" value={UpForm.FullName} name="FullName" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Date Of Birth</label>
                                    <input type="text" value={UpForm.DateOfBirth} name="DateOfBirth" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Gender</label>
                                        <div className={DashStyle.Radio}>
                                            <label htmlFor="male"><input type="radio" id="male" name="Gender" value="Male" checked={UpForm.Gender === "Male"}  required onChange={hadleChange}/>Male</label>
                                            <label htmlFor="female"><input type="radio" id="female" name="Gender" value="Female" checked={UpForm.Gender === "Female"}  required onChange={hadleChange} />Female</label>
                                            <label htmlFor="other"><input type="radio" id="other" name="Gender" value="Other" checked={UpForm.Gender === "Other"}  required onChange={hadleChange} />Other</label>
                                        </div>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Education</label>
                                    <input type="text" value={UpForm.Education} name="Education" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Guardian</label>
                                    <input type="text" value={UpForm.guardian} name="guardian" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Guardian Occupation</label>
                                    <input type="text" value={UpForm.guardianOccupation} name="guardianOccupation" id=""  required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Guardian Phone</label>
                                    <input type="text" value={UpForm.guardianPhone} name="guardianPhone" id="" required  onChange={hadleChange}/>
                                    </div>
                                
                                    <div className={DashStyle.field}>
                                        <label>Mode</label>
                                    <input type="text" value={UpForm.Mode} name="Mode" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>location</label>
                                    <div style={{width:'300px'}}>
                                        <div className={DashStyle.Check}>
                                        <label htmlFor="tecnopark"><input type="radio" name="location" id="tecnopark" value='tecnopark' checked={UpForm.location==='tecnopark'} onChange={hadleChange}/>Tecnopark TVM</label>
                                        <label htmlFor="Thampanoor"><input type="radio" name="location" id="Thampanoor" value="Thampanoor" checked={UpForm.location==='Thampanoor'} onChange={hadleChange}/>Thampanoor</label>
                                        <label htmlFor="Kochi"><input type="radio" name="location" id="Kochi" value="Kochi" checked={UpForm.location==='Kochi'} onChange={hadleChange}/>Kochi</label>
                                        <label htmlFor="Nagarcoil"><input type="radio" name="location" id="Nagarcoil"  value="Nagarcoil" checked={UpForm.location==='Nagarcoil'} onChange={hadleChange} />Nagarcoil</label>
                                        <label htmlFor="online"><input type="radio" name="location" id="online" value="online" checked={UpForm.location==='online'} onChange={hadleChange} />Online</label>
                                    </div>
                                    </div>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Timing</label>
                                    <div className={DashStyle.flexSec}>
                                                             <label htmlFor="8am-10am"><input type="checkbox" name="Timing" id="8am-10am" value="8am-10am" checked={UpForm.Timing==='8am-10am'} onChange={hadleChange}/>Between 8am-12pm</label>
                                                            <label htmlFor="9pm-1pm"><input type="checkbox" name="Timing" id="9pm-1pm" value="9pm-1pm" checked={UpForm.Timing==='9pm-1pm'} onChange={hadleChange}/>Between 9am-1pm</label>
                                                            <label htmlFor="1pm-6pm"><input type="checkbox" name="Timing" id="1pm-6pm" value="1pm-6pm" checked={UpForm.Timing==='1pm-6pm'} onChange={hadleChange}/>Between 1pm-6pm</label>
                                                            <label htmlFor="6pm-10pm"><input type="checkbox" name="Timing" id="6pm-10pm" value="6pm-10pm" checked={UpForm.Timing==='6pm-10pm'} onChange={hadleChange}/>Between 6pm-10pm</label>
                                                        </div>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Address</label>
                                    <input type="text" value={UpForm.address} name="address" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>Country</label>

                                    <input type="text" value={UpForm.Country} name="Country" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>states</label>
                                    <input type="text" value={UpForm.states} name="states" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>city</label>
                                    <input type="text" value={UpForm.city} name="city" id="" required  onChange={hadleChange}/>
                                    </div>
                                    <div className={DashStyle.field}>
                                        <label>pincode</label>
                                    <input type="text" value={UpForm.pincode} name="pincode" id="" required  onChange={hadleChange}/>
                                    </div>
                                    
                                        
                                        
                                     <div className={DashStyle.buttonWrap}>
                                        <button type="submit" className={DashStyle.Btn2}>Update</button>
                                    </div>
                                </div>
                                
                                </form>
                        </div>
                    }
                    {ProfileSet&&<div  className={DashStyle.CourseList}>
                        <h3>Enrolled Courses</h3>
                         <div className={DashStyle.field}>
                             <ul className={DashStyle.courseUl}>
                                <li>{user.Course}</li>
                                {user?.EnrollCR?.map((c, i) => (
                                    <li key={c._id || i}>{c.EnCorName}</li>
                                ))}
                            </ul>
                        </div>
                    </div>}
                </div>
            </div>
            {/* this portion */}

            
        </div>
</div>
         {activeModal === "password" && (
            <div className={DashStyle.modal}>
                <h3>Change Password</h3>
                <form onSubmit={handlePasswordChange}>
                    <input type="password" placeholder="Old Password" name="oldPassword" onChange={hardOpChange} required />
                    <input type="password" placeholder="New Password" name="newPassword" onChange={hardOpChange} required />
                    <button type="submit">Update</button>
                </form>
                <button onClick={() => setActiveModal("")}>Close</button>
            </div>
        )}

      {activeModal === "email" && (
            <div className={DashStyle.modal}>
                <h3>Change Email</h3>
                <form >
                    <input type="email" value={user.email} name="oldEmail" onChange={hardOpChange}  />
                    
                    <input type="email" placeholder="New Email" name="newEmail" onChange={hardOpChange} required />
                    <button onClick={EmailOtp}>{hide?<p>Generate OTP</p>:<Loading/>}</button>
                    {/* <input type="text" name='otp' placeholder='Enter OTP'  onChange={(e)=>setOtp(e.target.value)} /> */}
                    <div className={DashStyle.otpcontainer}>
                        <input type="text" maxLength="1" pattern='[0-9]*' inputMode='numeric' value={OTPS[0]} name='o1' id='o1' className={DashStyle.otpin} onChange={(e)=>optmanage(e,0)} onKeyDown={(e)=>Backslash(e,0)}/>
                        <input type="text" maxLength="1" pattern='[0-9]*' inputMode='numeric' value={OTPS[1]} name='o2' id='o2' className={DashStyle.otpin} onChange={(e)=>optmanage(e,1)} onKeyDown={(e)=>Backslash(e,1)}/>
                        <input type="text" maxLength="1"  pattern='[0-9]*' inputMode='numeric' value={OTPS[2]} name='o3' id='o3' className={DashStyle.otpin} onChange={(e)=>optmanage(e,2)} onKeyDown={(e)=>Backslash(e,2)}/>
                        <input type="text" maxLength="1" pattern='[0-9]*' inputMode='numeric' value={OTPS[3]} name='o4' id='o4' className={DashStyle.otpin} onChange={(e)=>optmanage(e,3)} onKeyDown={(e)=>Backslash(e,3)}/>
                    </div>
                    <button onClick={EmailVerify} >Enter</button>
                    
                    
                </form>
                <button onClick={() => setActiveModal("")}>Close</button>
            </div>
        )}

          {activeModal === "course" && (
            <div className={DashStyle.modal}>
                <h3>Enroll Course</h3>
                <form onSubmit={handleCourseEnroll}>
                    <div>
                        <label htmlFor="Course" className={DashStyle.CommonLabel}>Course</label>
                        <select className={DashStyle.CommonInput} value={HardOpData.AnCourse} onChange={(e)=>setHardOpData({...HardOpData,[e.target.name]:e.target.value})} name="AnCourse" id="course" required>
                            <option value="">Select Courses</option>
                                    {category.map(cat=>(
                                        <optgroup key={cat._id} label={cat.category_name}>
                                            {course.filter(course=>course.category_code===cat.category_code).map(c=>(
                                                <option key={c._id} value={c.course_name}>{c.course_name}</option>                                        ))}
                                        </optgroup>
                                    ))}
                        </select>
                    </div>
                    <button type="submit">{hide?<p>Enroll</p>:<Loading/>}</button>
                </form>
                <button onClick={() => setActiveModal("")}>Close</button>
            </div>
        )}

        {activeModal === "profilePic" && (
            
                 <div className={DashStyle.modal}>
                <h3>Update Profile Picture</h3>
                <form onSubmit={handleProfilePic}>
                    <input type="file" name="profilePic" accept="image/*" onChange={hardOpChange} required />
                    <button type="submit">Upload</button>
                </form>
                <button onClick={() => setActiveModal("")}>Close</button>
            </div>
  
     

           
        )}


    </div>


  )
}

export default Dashboard