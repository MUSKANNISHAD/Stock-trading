import { Link } from 'react-router-dom';

export default function Universe() {
  return (
    <div className='container mt-5'>
      <div className="row text-center" style={{ marginBottom: "2rem"}}>
        <h1>The Zerodha universe</h1>
        <p>Extend your trading and investment experience even further with our partner platforms.</p>

        <div className='col-4 p-3 mt-5'>
          <img src="/media/smallcaseLogo.png" alt="smallcase" />
          <p className='text-muted text-small'>Thematic investment platform</p>
        </div>
        <div className='col-4 p-3 mt-5'>
          <img src="/media/sensibullLogo.svg" alt="Sensibull" />
          <p className='text-muted text-small'>Options trading platform</p>
        </div>
        <div className='col-4 p-3 mt-5'>
          <img src="/media/streakLogo.png" alt="Streak" />
          <p className='text-muted text-small'>Algo &amp; strategy platform</p>
        </div>
        <div className='col-4 p-3 mt-5'>
          <img src="/media/zerodhaFundhouse.png" alt="Zerodha Fund House" />
          <p className='text-muted text-small'>Asset management</p>
        </div>
        <div className='col-4 p-3 mt-5'>
          <img src="/media/goldenpiLogo.png" alt="GoldenPi" />
          <p className='text-muted text-small'>Bonds trading platform</p>
        </div>
        <div className='col-4 p-3 mt-5'>
          <img src="/media/dittoLogo.png" alt="Ditto" />
          <p className='text-muted text-small'>Insurance advisory</p>
        </div>
        <Link style={{ width: "30%", margin: "0 auto" }} className="btn btn-primary fs-5 SignupForm" to="/signup">
          Signup Now
        </Link>


      </div>

    </div>
  )
}
