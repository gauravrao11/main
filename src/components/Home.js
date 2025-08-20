import React from 'react'
import Header from './Header'
import "./main.css"
const home = () => {
  return (
    <div>

      <div className='home' style={{}}>

        <div className='hero-text ms-4'>
          <h1 style={{ color: 'white' }}>Modern Interior Design<br></br> Studio</h1>

          <p className='lorem'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</p>

          <button className='btn' type='button'>shop Now</button>



        </div>

        <div className='hero-image' style={{}}>
          <img src='https://themewagon.github.io/furni/images/couch.png'></img>


        </div>



      </div>

    </div>
  )
}

export default home
