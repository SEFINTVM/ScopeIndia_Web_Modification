import React from 'react'
import PageInStyle from './PageIntro.module.css'

function PageIntro() {
  return (
    <div>
        <div className={PageInStyle.PageIntro}>
                <h1>Your career partner!</h1>
                <h2>Center for Software, Networking, & Cloud Education</h2>
                <h3>One of India's best Training destinations for Software, Networking, DevOps and Cloud Computing courses with 18 years of Industrial experience. Over 1,000 students find their dream careers each year, and we have assisted more than 15,000 students so far.</h3>
            </div>
        
            <div className={PageInStyle.CertificationPart}>
                <h4>Get Globally Certified from SCOPE INDIA</h4>
                <div className={PageInStyle.imagegridhome} >
                    <img src="https://scopeindia.org/images/microsoft.png" className={PageInStyle.gridimagehome} alt="" />
                    <img src="https://scopeindia.org/images/ibm.png"  className={PageInStyle.gridimagehome} alt="" />
                    <img src="https://scopeindia.org/images/google.png" className={PageInStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/amazon.png" className={PageInStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/redhat.png" className={PageInStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/istqb.png" className={PageInStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/cisco.png" className={PageInStyle.gridimagehome}  alt="" />
                    <img src="https://scopeindia.org/images/github.png" className={PageInStyle.gridimagehome}  alt="" />
                </div>
            </div>
    </div>
  )
}

export default PageIntro