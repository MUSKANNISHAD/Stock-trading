import React from 'react';
import "./Home.css";


export default function Education() {
  return (
    <div>
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-6">
            <img src='/media/education.svg' alt="education"></img>
          </div>
          <div className="col-6">
            <h2 className='mb-3'>Free and open market education</h2>
            <p className='mb-3'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
            <a style={{ textDecoration: "none" }} href="#">Varsity </a> <i className="fa-solid fa-arrow-right mb-5" style={{ color: "blue" }}></i>
            <p className='mb-3'>TradingQ&amp;A, the most active trading and investment community in India for all your market related queries.</p>
            <a style={{ textDecoration: "none" }} href="#">TradingQ&amp;A </a> <i className="fa-solid fa-arrow-right" style={{ color: "blue" }}></i>
          </div>

        </div>
      </div>

    </div>
  )
}
