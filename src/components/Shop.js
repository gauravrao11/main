import React from 'react';

const shop = () => {
  const shopeStyle = {
    color: "red"
  };

  const imgStyle = {
    width: "200px"
  };

  const shope = [
    {
      img: "https://themewagon.github.io/furni/images/product-3.png",
      name: "hello"
    },
    {
      img: "https://themewagon.github.io/furni/images/product-1.png",
      name: "hello"
    },
    {
      img: "https://themewagon.github.io/furni/images/product-2.png",
      name: "hello"
    },
    {
      img: "https://themewagon.github.io/furni/images/product-3.png",
      name: "hello"
    }

    
  ];
  


  return (
    <div>
      <div className='shop'>
        <h1 className='shopeh1' style={shopeStyle}>Shop</h1>
      </div>

      <div className='flx'>
        {shope.map((item, index) => (
          <div key={index}>
            <img src={item.img} alt='shop item' style={imgStyle} />
            <p className='name'>{item.name}</p>
          </div>
        ))}
      </div>

      <div className='flx2'>
        {shope.map((item, index) => (
          <div key={index}>
            <img src={item.img} alt='shop item' style={imgStyle} />
            <p className='name2'>{item.name}</p>
          </div>
        ))}
      </div>



       <div className="footer-container">
      <div className="newsletter">
        <h4>📧 Subscribe to Newsletter</h4>
        <div className="input-group">
          <input type="text" placeholder="Enter your name" />
          <input type="email" placeholder="Enter your email" />
          <button>📤</button>
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-left">
          <h2>Furni.</h2>
          <p>
            Donec facilisis quam ut purus rutrum lobortis. <br />
            Donec vitae odio quis nisl dapibus malesuada. <br />
            Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <p>About us</p>
            <p>Services</p>
            <p>Blog</p>
            <p>Contact us</p>
          </div>
          <div>
            <p>Support</p>
            <p>Knowledge base</p>
            <p>Live chat</p>
          </div>
          <div>
            <p>Jobs</p>
            <p>Our team</p>
            <p>Leadership</p>
            <p>Privacy Policy</p>
          </div>
          <div>
            <p>Nordic Chair</p>
            <p>Kruzo Aero</p>
            <p>Ergonomic Chair</p>
          </div>
        </div>
      </div>

      <div className="footer-image">
        <img src="https://themewagon.github.io/furni/images/couch.png" alt="Chair" />
      </div>
    </div>

      




    </div>
  );
};

export default shop;
