import React from 'react';
import LeftSection from './LeftSection.jsx';
import RightSection from './RightSection.jsx';
import Universe from './Universe.jsx';
import Hero from './Hero.jsx';

export default function productPage() {
    return (
        <div>
            <Hero />
            <LeftSection imageUrl="/media/kite.png"
                productName="Kite"
                productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <RightSection
                imageUrl="/media/console.png"
                productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
                productName="Console"
                learnMore="" />
            <LeftSection imageUrl="/media/coin.png"
                productName="Coin"
                productDescription="Buy direct mutual funds online, commission-free, delivered directly to your demat account. Enjoy the investment experience on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <RightSection
                imageUrl="/media/kiteconnect.png"
                productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our client base."
                productName="Kite Connect API"
                learnMore="" />
            <LeftSection imageUrl="/media/varsity.png"
                productName="Varsity mobile"
                productDescription="An easy-to-grasp collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <p className="text-center mt-5 mb-5">Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>
            <Universe />

        </div>
    )
}
