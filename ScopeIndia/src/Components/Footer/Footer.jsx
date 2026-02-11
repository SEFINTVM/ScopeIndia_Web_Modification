import React from 'react'
import FooterStyle from './Footer.module.css'

function Footer() {
  return (
    <div><div className={FooterStyle.Footer}>
        <p>We are located at Technopark TVM | Thampanoor TVM | Kochi, Kerala | Nagercoil, Tamil Nadu</p>
        <p>
            <a href="tel:+919745936073">9745936073 (TPK)</a>
            <a href="tel:+9745936073">9745936073 (TVM)</a>
            <a href="tel:+7592939481">7592939481 (EKM)</a>
            <a href="tel:+8075536185">8075536185 (NGL)</a>
            <a href="mailto:info@scopeindia.org?subject=I want to know more about courses">info@scopeindia.org</a>
        </p>

        <p className={FooterStyle.FooterLine}>
        All Rights Reserved <a >SCOPE INDIA & SUFFIX E SOLUTIONS PRIVATE LIMITED</a> &copy;&nbsp;2007-2025 SCOPE INDIA <span>|</span> <a href="">Privacy Policy</a> <span>|</span><a href="">Blog</a>
        </p>

    </div></div>
  )
}

export default Footer