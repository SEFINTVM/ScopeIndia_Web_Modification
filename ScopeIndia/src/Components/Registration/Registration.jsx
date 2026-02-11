import Footer from '../Footer/Footer'
import RegStyle from './Registration.module.css'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify'

function Registration() {
    const Navigate=useNavigate()
    const [course,setCourse]=useState([])
    const [category,setCategory]=useState([])
    const [formData, setFormData] = useState({
        FullName: '',
        DateOfBirth: '',
        Gender: '',
        Education: '',
        phone: '',
        email: '',
        guardian: '',
        guardianOccupation: '',
        guardianPhone: '',
        Course: '',
        Mode: '',
        location: '',
        Timing: [],
        address: '',
        Country: '',
        states: '',
        city: '',
        pincode: ''
    });



    // const groupedCourses = {};

    // course.forEach(course => {
    // if (!groupedCourses[course.category_code]) {
    //     groupedCourses[course.category_code] = [];
    // }
    // groupedCourses[course.category_code].push(course);
    // });



    const handleSubmit=(e)=>{
        
        setFormData({...formData, [e.target.name]:e.target.value})

    }

    
    const submit= async (e)=>{
         e.preventDefault();

        try {
            const response = await fetch('http://localhost:4000/api/addStudent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            toast.success(data.message);

            setFormData({
                FullName: '',
        DateOfBirth: '',
        Gender: '',
        Education: '',
        phone: '',
        email: '',
        guardian: '',
        guardianOccupation: '',
        guardianPhone: '',
        Course: '',
        Mode: '',
        location: '',
        Timing: [],
        address: '',
        Country: '',
        states: '',
        city: '',
        pincode: ''
            })

            
            Navigate('/Login')
           

        } catch (err) {
            console.error(err);
            toast.error(err.message || 'Error submitting form');
        }
    }

    useEffect(()=>{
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
    },[])
  return (
    <div className={RegStyle.Main}>
        <div className={RegStyle.RegContainer}>
            <div>
                <h1>Course Registration at SCOPE INDIA</h1>
                <h2>Center for Software,Networking  & Cloud Education</h2>
                <h3>One of India's best Training destinations for Software, Networking, DevOps and Cloud Computing courses with 18 years of Industrial experience. Over 1,000 students find their dream careers each year, and we have assisted more than 15,000 students so far.</h3>
            </div>
        </div> 
<form  onSubmit={submit} method='POST'>
        <div className={RegStyle.FormContainer}>
            
                <div>
                    <label htmlFor="FullName" className={RegStyle.CommonLabel}>Full Name (Required)</label>
                    <input type="text" id='FullName' name='FullName' value={formData.FullName} className={RegStyle.CommonInput} onChange={handleSubmit} required />
                </div>
                <div>
                    <label htmlFor="DateOfBirth" className={RegStyle.CommonLabel}>Date Of Birth(Required)</label>
                    <input type="date" id='DateOfBirth' name='DateOfBirth' value={formData.DateOfBirth}  className={RegStyle.CommonInput} onChange={handleSubmit} required />
                </div>
                <div>
                    <label htmlFor="Gender" className={RegStyle.CommonLabel}>Gender(Required)</label>
                    <div className={RegStyle.flexSec}>
                        <label htmlFor="male"><input type="radio" id="male" name="Gender" value="Male" checked={formData.Gender === "Male"}  required onChange={handleSubmit}/>Male</label>
                        <label htmlFor="female"><input type="radio" id="female" name="Gender" value="Female" checked={formData.Gender === "Female"}  required onChange={handleSubmit} />Female</label>
                        <label htmlFor="other"><input type="radio" id="other" name="Gender" value="Other" checked={formData.Gender === "Other"}  required onChange={handleSubmit} />Other</label>
                    </div>
                </div>
                <div>
                    <label htmlFor="Education" className={RegStyle.CommonLabel}>Educational Qualification</label>
                    <input type="text" id='Education' name='Education' value={formData.Education} className={RegStyle.CommonInput} onChange={handleSubmit} />
                </div>
                <div>
                    <label htmlFor="phone" className={RegStyle.CommonLabel}>Phone Number(Required)</label>
                    <input type="text" id='phone' name='phone' value={formData.phone} className={RegStyle.CommonInput} required onChange={handleSubmit}/>
                </div>
                <div>
                    <label htmlFor="email" className={RegStyle.CommonLabel}>Email (Required)</label>
                    <input type="email" id='email' name='email' value={formData.email} className={RegStyle.CommonInput} required onChange={handleSubmit}/>
                </div>
                <div>
                    <label htmlFor="guardian" className={RegStyle.CommonLabel}>Guardians Name</label>
                    <input type="text" id='guardian' name='guardian' value={formData.guardian} className={RegStyle.CommonInput} onChange={handleSubmit}/>
                </div>
                <div>
                    <label htmlFor="guardianOccupation" className={RegStyle.CommonLabel}>Guardians Occupation</label>
                    <input type="text" id='guardianOccupation' name='guardianOccupation' value={formData.guardianOccupation} className={RegStyle.CommonInput} onChange={handleSubmit}/>
                </div>
                <div>
                    <label htmlFor="guardianPhone" className={RegStyle.CommonLabel}>Guardians Phone</label>
                    <input type="text" id='guardianPhone' name='guardianPhone' value={formData.guardianPhone} className={RegStyle.CommonInput} onChange={handleSubmit}/>
                </div>
                <div>
                    <label htmlFor="Course" className={RegStyle.CommonLabel}>Course</label>
                    
                   <select
                        className={RegStyle.CommonInput} value={formData.Course} onChange={handleSubmit} name="Course" id="course" required>
                        <option value="">
                            Select Courses
                        </option>
                                   {category.map(cat=>(
                                        <optgroup key={cat._id} label={cat.category_name}>
                                            {course.filter(course=>course.category_code===cat.category_code).map(c=>(
                                                <option key={c._id} value={c.course_name}>{c.course_name}</option>
                                            ))}
                                        </optgroup>
                                   ))
                                    
                                   }
                        
                        </select>


                </div>
                <div>
                    <label htmlFor="Mode" className={RegStyle.CommonLabel}>Training Mode (Required)</label>
                    <div className={RegStyle.flexSec}>
                        <label htmlFor="Online"><input type="radio" name="Mode" id="Online" value='Online' checked={formData.Mode==='Online'}  onChange={handleSubmit}/>Online</label>
                    <label htmlFor="Offline"><input type="radio" name="Mode" id="Offline" value='Offline' checked={formData.Mode==='Offline'}  onChange={handleSubmit}/>Offline</label>
                    </div>
                </div>
                <div className={RegStyle.Location}>
                     <label htmlFor="location" className={RegStyle.CommonLabel}>SCOPE INDIA Location (Required)</label>
                    <div className={RegStyle.flexSec}>
                        <label htmlFor="tecnopark"><input type="radio" name="location" id="tecnopark" value='tecnopark' checked={formData.location==='tecnopark'} onChange={handleSubmit}/>Tecnopark TVM</label>
                        <label htmlFor="Thampanoor"><input type="radio" name="location" id="Thampanoor" value="Thampanoor" checked={formData.location==='Thampanoor'} onChange={handleSubmit}/>Thampanoor</label>
                        <label htmlFor="Kochi"><input type="radio" name="location" id="Kochi" value="Kochi" checked={formData.location==='Kochi'} onChange={handleSubmit}/>Kochi</label>
                        <label htmlFor="Nagarcoil"><input type="radio" name="location" id="Nagarcoil"  value="Nagarcoil" checked={formData.location==='Nagarcoil'} onChange={handleSubmit} />Nagarcoil</label>
                        <label htmlFor="online"><input type="radio" name="location" id="online" value="online" checked={formData.location==='online'} onChange={handleSubmit} />Online</label>
                    </div>
                </div>
                <div className={RegStyle.Timing}>
                    <label htmlFor="Timing">Preferred Training Timings (Required)</label>
                    <div className={RegStyle.flexSec}>
                         <label htmlFor="8am-10am"><input type="checkbox" name="Timing" id="8am-10am" value="8am-10am" checked={formData.Timing==='8am-10am'} onChange={handleSubmit}/><p>Between 8am-12pm</p></label>
                        <label htmlFor="9pm-1pm"><input type="checkbox" name="Timing" id="9pm-1pm" value="9pm-1pm" checked={formData.Timing==='9pm-1pm'} onChange={handleSubmit}/><p>Between 9am-1pm</p></label>
                        <label htmlFor="1pm-6pm"><input type="checkbox" name="Timing" id="1pm-6pm" value="1pm-6pm" checked={formData.Timing==='1pm-6pm'} onChange={handleSubmit}/><p>Between 1pm-6pm</p></label>
                        <label htmlFor="6pm-10pm"><input type="checkbox" name="Timing" id="6pm-10pm" value="6pm-10pm" checked={formData.Timing==='6pm-10pm'} onChange={handleSubmit}/><p>Between 6pm-10pm</p></label>
                    </div>
                </div>
                <div>
                    <label htmlFor="address" className={RegStyle.CommonLabel}>Address</label>
                    <input type="text" className={RegStyle.CommonInput} id='address' name='address' value={formData.address} onChange={handleSubmit}/>
                </div>
                <div>
                    <label htmlFor="country" className={RegStyle.CommonLabel}>Country</label>
                    <input type="text" name="Country" id="Country" value={formData.Country} onChange={handleSubmit} />
                        
                </div>
                <div>
                    <label htmlFor="state" className={RegStyle.CommonLabel}>State</label>
                        <input type='text' name='states' id='states' value={formData.states} onChange={handleSubmit}/>
                             
                </div>
                <div>
                    <label htmlFor="city" className={RegStyle.CommonLabel}>City</label>
                    <input type='text' name='city' value={formData.city} onChange={handleSubmit}/>
                   
                            
                </div>
                <div>
                    <label htmlFor="pincode" className={RegStyle.CommonLabel}>Pincode</label>
                    <input type="text" className={RegStyle.CommonInput} value={formData.pincode} id='pincode' name='pincode' onChange={handleSubmit}/>
                </div>

                <div className={RegStyle.submit}>
                    <button type="submit" >Complete Registration  </button>
                </div>

        </div>
        </form>

        <Footer/>
    </div>
  )
}

export default Registration