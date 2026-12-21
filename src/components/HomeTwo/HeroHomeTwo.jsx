import React from 'react';
import heroMan from '../../assets/images/hero-mans.png';
import heroThumb from '../../assets/images/hero-thumb-3.png';
import shapeTen from '../../assets/images/shape/shape-10.png';
import shapeEleven from '../../assets/images/shape/shape-11.png';
import shapeTwelve from '../../assets/images/shape/shape-12.png';
import shapeNine from '../../assets/images/shape/shape-9.png';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeTwo() {
    return (
        <>
            <section className="appie-hero-area-2 mb-90 kvs-hero-3d-section" style={{ paddingBottom: '80px' }}>
                <AuroraShaderBackground theme="navy" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <div className="appie-hero-content-2">
                                <span style={{ color: '#8eeeff' }}>14 day free</span>
                                <h1 className="appie-title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate delay={0.1}>
                                        Ready to launch your app in one,
                                    </KineticText>{' '}
                                    <span>Application</span>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>Find the best application in the appie.</p>
                                <form action="#">
                                    <div className="input-box">
                                        <input type="text" placeholder="info@appie.com" />
                                        <i className="fal fa-envelope" />
                                        <ShimmerCTA>
                                            <button type="button">
                                                <i className="fal fa-arrow-right" />
                                            </button>
                                        </ShimmerCTA>
                                    </div>
                                </form>
                                <div className="hero-users">
                                    <img src={heroMan} alt="" />
                                    <span style={{ color: '#ffffff' }}>
                                        30k <span style={{ color: '#8eeeff' }}> Feedback</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="kvs-hero-3d-canvas-layer">
                                <PhoneLocker3D triggerSelector=".appie-hero-area-2" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="appie-hero-thumb-3" style={{ zIndex: 3, opacity: 0.9 }}>
                    <VelocityParallax speed={16} pitch={3}>
                        <img src={heroThumb} alt="" />
                    </VelocityParallax>
                </div>
                <div className="hero-shape-1">
                    <img src={shapeNine} alt="" />
                </div>
                <div className="hero-shape-2">
                    <img src={shapeTen} alt="" />
                </div>
                <div className="hero-shape-3">
                    <img src={shapeEleven} alt="" />
                </div>
                <div className="hero-shape-4">
                    <img src={shapeTwelve} alt="" />
                </div>
            </section>
        </>
    );
}

export default HeroHomeTwo;
