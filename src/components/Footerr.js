import React from 'react'

function Footerr() {
  return (
    <div className='footer'>
        <button className='back'>Back To Top</button>
        <div className='footer_content'>
            <img className='logo'/>
            <div className='sections'>
                <a href="#">About</a><br/>
                <a href="#">Blog</a><br/>
                <a href="#">Contact</a>

            </div>
            <button className='signin'>Sign In</button>
        </div>
        <div>
            <a href="#">Home</a>
            <a href="#">Privacy</a>

            <a href="#">Terms Of Use</a>

            <a href="#">Cookie Preference</a>
            <a href="#">@2026 Movievy</a>

        </div>
    </div>
  )
}

export default Footerr