import React, { useEffect, useState } from 'react'
import CourseStyle from './Course.module.css'
import PageIntro from '../PageIntro/PageIntro'
import Footer from '../Footer/Footer'

function Course() {

    const [course,setCourse]=useState([])
    const [category,setCategory]=useState([])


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
                    alert('Error fetching courses');
                }
            }
            fetchCourse();
        },[])
  return (
    <div className={CourseStyle.Main}>
        <PageIntro/>
    <div >
        {
            category.map(cat=>(
                <>
                    <div key={cat._id} className={CourseStyle.HeadingSec} ><h2>{cat.category_name}</h2></div>
                    <section className={CourseStyle.Listsection}>
                        {
                            course.filter(c=>c.category_code===cat.category_code).map(cor=>(
                                <div key={cor._id}>
                                    {cor.course_name}
                                </div>
                            ))
                        }
                    </section>
                </>
            ))
        }
    </div>
    <Footer/>
    </div>
  )
}

export default Course