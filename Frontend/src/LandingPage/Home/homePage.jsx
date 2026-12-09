import Hero from './Hero.jsx';
import Awards from './Awards';
import Education from './Education';
import Pricing from './Pricing';
import Stats from '../Stats';
import OpenAccount from '../OpenAccount';


export default function homePage() {
    return (
        <div>
            <>
                <Hero />
                <Awards />
                <Stats />
                <Pricing />
                <Education />
                <OpenAccount />
            </>
        </div>
    )
}
