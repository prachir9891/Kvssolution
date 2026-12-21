import React from 'react';
import HeroDot from '../../assets/images/hero-dot.png';
import heroThumb from '../../assets/images/hero-thumb-5.png';
import shape from '../../assets/images/shape/shape-10.png';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeFive() {
    return (
        <>
            <section className="appie-hero-area appie-hero-4-area kvs-hero-3d-section">
                <AuroraShaderBackground theme="navy" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <div className="appie-hero-content appie-hero-content-4">
                                <span style={{ color: '#8eeeff' }}>30 Days Free Trial</span>
                                <h1 className="appie-title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate>Get it done with appie.io</KineticText>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>
                                    Tosser lemon squeezy chancer hanky panky arse plastered show off
                                    show off pick your nose and blow knackered bugger porkies.
                                </p>
                                <ShimmerCTA>
                                    <a className="main-btn" href="#">
                                        Let’s Talk
                                    </a>
                                </ShimmerCTA>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="appie-hero-thumb appie-hero-thumb-4">
                                <div className="kvs-hero-3d-canvas-layer">
                                    <PhoneLocker3D triggerSelector=".appie-hero-4-area" />
                                </div>
                                <VelocityParallax speed={18} pitch={4}>
                                    <div className="kvs-hero-glass-frame" style={{ marginInline: 'auto' }}>
                                        <img src={heroThumb} alt="" />
                                    </div>
                                </VelocityParallax>
                                <div className="hero-dot">
                                    <img src={HeroDot} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-shape-1">
                    <img src={shape} alt="" />
                </div>
            </section>
        </>
    );
}

export default HeroHomeFive;
