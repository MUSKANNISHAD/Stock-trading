import React from 'react'

export default function Hero() {
    return (
        <div className="container">
            <div className="row p-5 mt-5 border-bottom text-center">
                <h1>Pricing</h1>
                <h3 className='fs-4 text-muted mt-3'>Free equity investments and flat ₹20 intraday and F&amp;O trades</h3>
            </div>
            <div className="row p-5 mt-5">

                <div className="col-4 text-center">
                    <img src="/media/pricing0.svg" alt="pricing0" />
                    <h2 className='fs-3'>Free equity delivery</h2>
                    <p>All equity delivery investments (NSE, BSE) are absolutely free - ₹0 brokerage.</p>
                </div>
                <div className="col-4 text-center">
                    <img src="/media/intradayTrades.svg" alt="intraday trades" />
                    <h2 className='fs-3'>Intraday and F&amp;O <br></br> trades</h2>
                    <p>Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.</p>

                </div>
                <div className="col-4 text-center">
                    <img src="/media/pricing0.svg" alt="free direct mutual funds" />
                    <h2 className='fs-3'>Free direct MF</h2>
                    <p>All direct mutual fund investments are absolutely free - ₹0 commission and DP charges.</p>
                </div>


            </div>

        </div >
    )
}
