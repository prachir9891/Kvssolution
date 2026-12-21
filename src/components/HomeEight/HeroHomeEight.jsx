import React from 'react';
import hero from '../../assets/images/hero-thumb-9.png';
import shapeOne from '../../assets/images/shape/1.png';
import shapeTwo from '../../assets/images/shape/2.png';
import shapeThree from '../../assets/images/shape/3.png';
import shapeFour from '../../assets/images/shape/4.png';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeEight() {
    return (
        <>
            <section className="appie-hero-area appie-hero-8-area kvs-hero-3d-section">
                <AuroraShaderBackground theme="amber" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="appie-hero-content appie-hero-content-8">
                                <h1 className="appie-title">
                                    <KineticText immediate>We’re a full-range design app</KineticText>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>
                                    Jolly good excuse my french boot super my good sir cup of char
                                    richard about chinwag.
                                </p>
                                <ul>
                                    <li>
                                        <ShimmerCTA>
                                            <a href="#">
                                                <i className="fab fa-google-play" />
                                                <span>Google Play</span>
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                    <li>
                                        <ShimmerCTA>
                                            <a className="item-2" href="#">
                                                <i className="fab fa-apple" /> <span>App Store</span>
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="appie-hero-thumb-6">
                                <div className="kvs-hero-3d-canvas-layer">
                                    <PhoneLocker3D triggerSelector=".appie-hero-8-area" />
                                </div>
                                <VelocityParallax speed={16} pitch={4}>
                                    <div className="thumb text-center kvs-hero-glass-frame">
                                        <img src={hero} alt="" />
                                    </div>
                                </VelocityParallax>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="home-8-shape-1">
                    <img src={shapeThree} alt="" />
                </div>
                <div className="home-8-shape-2">
                    <img src={shapeFour} alt="" />
                </div>
                <div className="home-8-shape-3">
                    <img src={shapeOne} alt="" />
                </div>
                <div className="home-8-shape-4">
                    <img src={shapeTwo} alt="" />
                </div>
            </section>
        </>
    );
}

export default HeroHomeEight;
