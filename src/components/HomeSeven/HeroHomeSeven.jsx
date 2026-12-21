import React from 'react';
import heroThumb2 from '../../assets/images/hero-shape-2.png';
import heroThumb8 from '../../assets/images/hero-thumb-8.png';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeSeven() {
    return (
        <>
            <section className="appie-hero-area appie-hero-6-area appie-hero-7-area kvs-hero-3d-section">
                <AuroraShaderBackground theme="navy" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="appie-hero-content appie-hero-content-6 appie-hero-content-7">
                                <h1 className="appie-title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate>Creative way to Showcase your app</KineticText>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>
                                    Lost the plot so I said nancy boy I don't want no agro bleeder
                                    bum bag easy peasy cheesed off cheers ruddy.
                                </p>
                                <ul>
                                    <li>
                                        <ShimmerCTA>
                                            <a href="#">
                                                <i className="fab fa-apple"></i>
                                                <span>
                                                    Available on the <span>App Store</span>
                                                </span>
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                    <li>
                                        <ShimmerCTA>
                                            <a className="item-2" href="#">
                                                <i className="fab fa-google-play"></i>
                                                <span>
                                                    Available on the <span>Google Play</span>
                                                </span>
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                </ul>
                                <div className="info"></div>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="appie-hero-thumb-6">
                                <div className="kvs-hero-3d-canvas-layer">
                                    <PhoneLocker3D triggerSelector=".appie-hero-7-area" />
                                </div>
                                <VelocityParallax speed={16} pitch={4}>
                                    <div className="thumb text-center kvs-hero-glass-frame">
                                        <img src={heroThumb8} alt="" />
                                        <div className="back-image">
                                            <img src={heroThumb2} alt="" />
                                        </div>
                                    </div>
                                </VelocityParallax>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default HeroHomeSeven;
