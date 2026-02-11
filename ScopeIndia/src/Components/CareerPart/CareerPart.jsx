import React, { useEffect } from 'react'
import CareerStyle from './CareerPart.module.css'
import { TiTick } from "react-icons/ti";
import { MdOutlineElectricBolt } from "react-icons/md";
import { HiOutlineUserGroup } from "react-icons/hi";
import Footer from '../Footer/Footer';
import { useNavigate } from 'react-router-dom';


function CareerPart() {
 const navigate=useNavigate()
   
 

   
  return (
    <div className={CareerStyle.Main}>
        <div className={CareerStyle.PageIntro}>
        <h1>Your career partner!</h1>
        <h2>Center for Software, Networking, & Cloud Education</h2>
        <h3>One of India's best Training destinations for Software, Networking, DevOps and Cloud Computing courses with 18 years of Industrial experience. Over 1,000 students find their dream careers each year, and we have assisted more than 15,000 students so far.</h3>
    </div>

    <div className={CareerStyle.CertificationPart}>
        <h4>Get Globally Certified from SCOPE INDIA</h4>
        <div className={CareerStyle.imagegridhome} >
            <img src="https://scopeindia.org/images/microsoft.png" className={CareerStyle.gridimagehome} alt="" />
            <img src="https://scopeindia.org/images/ibm.png"  className={CareerStyle.gridimagehome} alt="" />
            <img src="https://scopeindia.org/images/google.png" className={CareerStyle.gridimagehome}  alt="" />
            <img src="https://scopeindia.org/images/amazon.png" className={CareerStyle.gridimagehome}  alt="" />
            <img src="https://scopeindia.org/images/redhat.png" className={CareerStyle.gridimagehome}  alt="" />
            <img src="https://scopeindia.org/images/istqb.png" className={CareerStyle.gridimagehome}  alt="" />
            <img src="https://scopeindia.org/images/cisco.png" className={CareerStyle.gridimagehome}  alt="" />
            <img src="https://scopeindia.org/images/github.png" className={CareerStyle.gridimagehome}  alt="" />
        </div>
    </div>

    <div className={CareerStyle.AboutCareer}>
        <div className={CareerStyle.Parent}>
            <h2>Dreaming about a career in IT</h2>
            <div className={CareerStyle.MainDiv}>
                <div className={CareerStyle.LeftDiv}>
                    <p>Spearheaded by the working professionals of Suffix E Solutions in flexible learning mode, we provide quality training with 100% placement support.</p>
                    <p>We provide comprehensive courses in:</p>

                    <div>
                        <ul>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Software Programming</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Data Science & AI</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Data Analytics</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Cloud Computing</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Mobile App Development</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>DevOps</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Software Testing</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Server Administration</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>NetWorking</li>
                            <li style={{display:"flex",alignItems:"center"}}><TiTick style={{color:"goldenrod"}}/>Digital Marketing</li>
                        </ul>
                    </div>
                </div>
                <div className={CareerStyle.RightDiv}>
                    <div>
                        <h3>Classes</h3>
                        <p>Learn Anywhere, Anytime - Online & in-Person Classes Available!</p>
                    </div>
                    <div>
                        <h3>Placement</h3>
                        <p>Guaranteed Success -100% Placement Support</p>
                    </div>
                    <div>
                        <h3>Training</h3>
                        <p>Training by Working Professionals of Suffix E Solutions</p>
                    </div>
                    <div>
                        <h3>Internship</h3>
                        <p>OJT (On the Job Training) under Suffix E Solutions after course completion with experience certificate</p>
                    </div>
                </div>
            </div>
        </div>
    </div>



    <div className={CareerStyle.Placement}>
        <div className={CareerStyle.ParentPlacement}>
            <h2>Placement Highlights</h2>
            <div className={CareerStyle.Highlights}>
                <div><span>100%</span><p>Placement Assistance</p></div>
                <div><span>1000+</span><p>Students are Getting Placed Every Year</p></div>
                <div><span>500+</span><p>Partner Companies</p></div>
            </div>

        </div>
    </div>


    <div className={CareerStyle.AISection}>
        <div className={CareerStyle.AISectionParent}>
            <h2 className={CareerStyle.Head2}>Match the Pace of Artificial Intelligence</h2>
            <h3>Study AI From SCOPE INDIA</h3>
            <div className={CareerStyle.AISectionMainDiv}>
                <div className={CareerStyle.ImageSection}>
                    <a href="">
                        <div className={CareerStyle.Robot}>
                            <img src="https://scopeindia.org/images/robo-scope-site.webp" alt="" />
                        </div>
                    </a>
                    <a href="">
                        <img src="https://scopeindia.org/ads/data-science-ai-course-scopeindia.webp" alt="" />
                    </a>
                </div>

                <a href="">
                    <div className={CareerStyle.RoadMap}>
                        <ul>
                            <li><TiTick/>Python 3.12</li>
                            <li><TiTick/>Pandas</li>
                            <li><TiTick/>Matplotlib and seaborn</li>
                            <li><TiTick/>Excel & Power BI</li>
                            <li><TiTick/>Machine Learning</li>
                            <li><TiTick/>English Training</li>
                            <li><TiTick/>Sql</li>
                            <li><TiTick/>NumPy</li>
                            <li><TiTick/>Tableau</li>
                            <li><TiTick/>Django & REST Services</li>
                            <li><TiTick/>Deep Learning & AI</li>
                            <li><TiTick/>Live Projects</li>
                        </ul>
                    </div>
                </a>
            </div>
            <p>Harness the capabilities of machine learning, deep learning, natural language processing and uncover hidden patterns, optimize processes, and drive smarter decision-making.</p>

        </div>

    </div>



    <div className={CareerStyle.FullStack}>
        <div className={CareerStyle.Main}>
            <h1 className={CareerStyle.Head}>Become a Full Stack Developer</h1>
            <div className={CareerStyle.CourseDet}>
                <div className={CareerStyle.FullStackDetails}>
                    <h3>Your pathway includes</h3>
                    <ul>
                        <li>
                            <span>1</span>
                            <div>
                                <h4>Foundation</h4>
                                <p>Programming Fundamentals, SQL</p>
                            </div>
                        </li>
                        <li>
                            <span>2</span>
                            <div>
                                <h4>Front End</h4>
                                <p>HTML,CSS,JavaScript,Bootstrap,Jquery,ReactJs</p>
                            </div>
                        </li>
                        <li>
                            <span>3</span>
                            <div>
                                <h4>Back End</h4>
                                <p>Pythin,Java,ASP.NET,PHP,JavaScript</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className={CareerStyle.FullStackImg}>
                    <img src="https://scopeindia.org/ads/full-stack-course-scopeindia.webp" alt="" />
                </div>
            </div>
        </div>

    </div>

    <div className={CareerStyle.NonCode}>
        <div className={CareerStyle.Main}>
            <h2><span>No Coding</span>Prowess? <span>Not a Problem</span></h2>
            <div className={CareerStyle.NonCodeDeatails}>
                <div className={CareerStyle.NonCodeImg}>
                    <img src="https://scopeindia.org/ads/software-testing-course-scopeindia.webp" alt="" />
                </div>
                <div className={CareerStyle.NonCodeList}>
                    <h4>Software Testing is the Gatway to Your IT Career</h4>
                    <ul>
                        <li><TiTick style={{color:'yellow'}}/>Mannual Testing</li>
                        <li><TiTick style={{color:'yellow'}}/>Automation Testing</li>
                        <li><TiTick style={{color:'yellow'}}/>Practical Sessions</li>
                        <li><TiTick style={{color:'yellow'}}/>Theoretical Sessions</li>
                        <li><TiTick style={{color:'yellow'}}/>Flexible Schedules</li>
                        <li><TiTick style={{color:'yellow'}}/>On Job Training</li>
                    </ul>
                </div>
            </div>
        <p className={CareerStyle.Text}>Start your tech journey today with <span>SCOPE INDIA</span> and make your mark in the IT industry!</p>
        </div>
    </div>


    <div className={CareerStyle.DevOpsSection}>
        <div className={CareerStyle.MainSection}>
            <h2>Career with DevOps</h2>
            <div className={CareerStyle.DevOpsContent}>
                <div className={CareerStyle.DevOpsServices}>
                    <h4>Master DevOps From SCOPE INDIA</h4>
                    <ul>
                        <li><TiTick className={CareerStyle.TickIcon}/>Build Applications</li>
                        <li><TiTick className={CareerStyle.TickIcon}/>Automate Workflow</li>
                        <li><TiTick className={CareerStyle.TickIcon}/>Popular Tools</li>
                        <li><TiTick className={CareerStyle.TickIcon}/>Cloud Management</li>
                        <li><TiTick className={CareerStyle.TickIcon}/>Deploy Applications</li>
                        <li><TiTick className={CareerStyle.TickIcon} />Hands-on-Experience</li>
                        <li><TiTick className={CareerStyle.TickIcon}/>Cloude Infrastructure</li>
                        <li><TiTick className={CareerStyle.TickIcon}/>Deployment Strategies</li>
                    </ul>
                </div>
                <div className={CareerStyle.DevOpsImage}>
                    <img src="https://scopeindia.org/ads/devops-course-scope-india.webp" alt="DevOps_Img" />
                </div>
            </div>
        </div>
    </div>




    <div className={CareerStyle.PowerBISection}>
        <div className={CareerStyle.PowerBIMain}>
            <h2>Match the Pace of Bussiness Intelligence</h2>
            <div className={CareerStyle.PowerBIContent}>
                <div>
                    <img src="https://scopeindia.org/ads/power-bi-course-scopeindia.webp" alt="PowerBi" />
                </div>
                <div className={CareerStyle.PowerBIList}>
                    <h4>Study Power BI From SCOPE INDIA </h4>
                    <ul>
                        <li><TiTick style={{color:'yellow'}}/>Transform Raw Data</li>
                        <li><TiTick style={{color:'yellow'}}/>Hands On Training</li>
                        <li><TiTick style={{color:'yellow'}}/>Flexible Schedules</li>
                        <li><TiTick style={{color:'yellow'}}/>Interactive Dashboard</li>
                        <li><TiTick style={{color:'yellow'}}/>Real-World Scenarios</li>
                        <li><TiTick style={{color:'yellow'}}/>on Job Training</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>


    <div className={CareerStyle.MissionSection}>
        <div className={CareerStyle.MissionMain}>
            <h2>our Mission & Vision</h2>
            <div className={CareerStyle.MissionContent}>
                <div className={CareerStyle.MissionDiv}>
                    <div className={CareerStyle.MissionLogo}>
                        <MdOutlineElectricBolt style={{color:'white', fontSize:'40px'}}/>
                    </div>
                    <h4>Our Mission</h4>
                    <p><span>SCOPE INDIA</span> seeks to close the knowledge gap between education and employment by offering interactive, industry-focused IT training  led by proficient working professionals and aligned with the latest trends and technologies. Our objective is to provide people with the technical expertise and confidence they need to build fulfilling careers.</p>
                    <ul>
                        <li><TiTick style={{color:'goldenrod'}}/>Industry aligned Curriculam</li>
                        <li><TiTick style={{color:'goldenrod'}}/>Practical Skill Development</li>
                        <li><TiTick style={{color:'goldenrod'}}/>Career focused training</li>
                    </ul>
                </div>

                <div className={CareerStyle.VisionDiv}>
                    <div className={CareerStyle.VisionLogo}>
                        < HiOutlineUserGroup style={{color:'white', fontSize:'40px'}} />

                    </div>
                    <h4>Our Vision</h4>
                    <p>We aspire to become the most respected and forward-thinking training organization in India and beyond by shaping the future of IT education via innovation, integrity, and strong industry ties. We intend to expand globally.</p>
                    <ul>
                        <li><TiTick style={{color:'goldenrod'}}/> Global Recognition</li>
                        <li><TiTick style={{color:'goldenrod'}}/> Innovation Leadership</li>
                        <li><TiTick style={{color:'goldenrod'}}/> Tecnology exellence</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <Footer/>
    </div>
  )
}

export default CareerPart