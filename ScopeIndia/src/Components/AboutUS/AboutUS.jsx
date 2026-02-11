import React from 'react'
import AboutStyle from './AboutUS.module.css'
import { HiAcademicCap } from "react-icons/hi2";
import { FaRegBuilding } from "react-icons/fa";
import { BsPersonCheckFill } from "react-icons/bs";
import Footer from '../Footer/Footer';

function AboutUS() {
  return (
    <div className={AboutStyle.Main}>

        <div className={AboutStyle.PageIntro}>
                <h1>Know About SCOPE INDIA</h1>
         </div>
        
            <div className={AboutStyle.CertificationPart}>
                <h4>Get Globally Certified from SCOPE INDIA</h4>
                <div className={AboutStyle.imagegridhome} >
                    <img src="https://scopeindia.org/images/microsoft.png" className={AboutStyle.gridimagehome} alt="" />
                    <img src="https://scopeindia.org/images/ibm.png"  className={AboutStyle.gridimagehome} alt="" />
                    <img src="https://scopeindia.org/images/google.png" className={AboutStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/amazon.png" className={AboutStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/redhat.png" className={AboutStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/istqb.png" className={AboutStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/cisco.png" className={AboutStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/github.png" className={AboutStyle.gridimagehome}  alt="" />
                </div>
            </div>


        <div>
            <div className={AboutStyle.Intro}>
                <div className={AboutStyle.Text}>
                    <h2>SCOPE INDIA, your career partner!</h2>
                    <h3>One of India's best Training destinations for Software, Networking, DevOps and Cloud Computing courses with 18 years of Industrial experience. Over 1,000 students find their dream careers each year, and we have assisted more than 15,000 students so far.</h3>
                    <p>Software, Networking, and Cloud Professional Education Centre in Kerala and Tamil Nadu from Suffix E Solutions with WORKING PROFESSIONALS oriented on-the-job TRAINING model. SCOPE INDIA provides courses for Software Programming in Python (Data Science | Artificial Intelligence | Machine Learning | Deep Learning, Data Analytics), Java, PHP, .Net, MERN, Software Testing Manual and Automation, Cloud Computing (AWS | Azure), Server Administration (MicroSoft MCSE | Linux RHCE), Networking (CCNA), DevOps, Mobile App Development in Flutter, and Digital Marketing. A Training with a 100% Trusted Job-Based Internship Model. SCOPE INDIA has a Strong Placement Cell that provides jobs to thousands of students annually. We assure you, you won't regret it after training from SCOPE INDIA!</p>
                    <p>This is how SCOPE INDIA can support both newbies and those experienced in the industry to upgrade their skills.</p>
                </div>
            
                <div>
                    <a href="">
                        <img src="https://scopeindia.org/images/5star.webp" alt="" width={'200px'}/>
                    </a>
                    <h4>Google 4.9 * Rated Institute</h4>
                </div>
            </div>


            <div className={AboutStyle.Story}>
                <h3>Our Story</h3>
                <div className={AboutStyle.StorySec}>
                    <div className={AboutStyle.RightStory}>
                        <div className={AboutStyle.Found}>
                            <h4>Founded in 2007</h4>
                            <p>With over two decades of experience creating extensive internet systems, Suffix E Solutions is a top provider of networking and software services. By concentrating on our clients' primary needs, we provide dependable and useful solutions that are suited to their specifications. From documentation and framework design to coding, testing, and continuing maintenance, we have experience with every stage of the development lifecycle. Our knowledgeable engineers, who have 18 years of experience in a variety of fields, offer detailed direction at every stage of the development process. Our vast knowledge base enables us to provide our clients with accurate and efficient solutions.</p>
                            <img src="https://scopeindia.org/images/scope-india-iso-certified.webp" alt=""  width={'300px'}/>
                        </div>
                        <div className={AboutStyle.Evolution}>
                            <h4>Evolution</h4>
                            <p>SCOPE INDIA was launched in 2015 by Suffix E Solutions to address the growing demand for industry-relevant IT training under proficient working professionals. What began as a mission to bridge the gap between education and employment has grown into one of the most recognized names in tech education.</p>
                        </div>
                        <div className={AboutStyle.Growth}>
                            <h4>Growth</h4>
                            <p>SCOPE INDIA began its journey in Trivandrum in 2015 and has steadily grown into a multi-location training powerhouse. In 2019, we expanded to Kochi to support more aspiring professionals. In 2021, the Nagercoil branch was proudly launched, and in 2023, we launched our Technopark branch - bringing our high-quality training even closer to the heart of Kerala's IT hub. Each branch reflects our commitment to making world-class IT education accessible to more people.</p>
                        </div>
                    </div>
                    
                    <div className={AboutStyle.LeftStory}>
                        <div className={AboutStyle.ImgDiv}>
                            <img src="https://scopeindia.org/images/team-animation.gif" alt=""  width={'300px'}/>
                        </div>
                        <div>
                            <div className={AboutStyle.wrapper}>
                            <div className={AboutStyle.background}></div>
                                <div className={AboutStyle.successCard}>
                                    <div className={AboutStyle.item}>
                                        <div className={AboutStyle.icon}>
                                            <HiAcademicCap />
                                        </div>
                                        <div>
                                            <h4>15000+</h4>
                                            <p>Students are Placed</p>
                                        </div>
                                    </div>

                                    <div className={AboutStyle.item}>
                                        <div className={AboutStyle.icon}>
                                            <FaRegBuilding />
                                        </div>
                                        <div>
                                            <h4>500+</h4>
                                            <p>Partner Companies</p>
                                        </div>
                                    </div>

                                    <div className={AboutStyle.item}>
                                        <div className={AboutStyle.icon}>
                                            <BsPersonCheckFill />
                                        </div>
                                        <div>
                                            <h4>100%</h4>
                                            <p>Placement Assistance</p>
                                        </div>
                                    </div>
                                </div>
                        </div>
                        </div>
                       

                        <div className={AboutStyle.Impact}>
                            <h4>Present Day Impact</h4>
                            <p>SCOPE INDIA has helped 15,000+ students build successful careers in IT. From fresh graduates to working professionals, our alumni are now placed in reputed companies across India and abroad, thanks to our dedicated placement support and industry-driven training. The team adopts all contemporary technologies from time to time, including Data Science, Artificial Intelligence, Cloud Computing, DevOps, etc.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div style={{display:'flex', flexDirection:'column' ,justifyItems:'center',justifyContent:'center'}}>
            <Footer/>
        </div>
    </div>
  )
}

export default AboutUS