import React from 'react';
import heroThumbOne from '../../assets/images/hero-thumb-1.png';
import heroThumbTwo from '../../assets/images/hero-thumb-2.png';
import shapeTwo from '../../assets/images/shape/shape-2.png';
import shapeThree from '../../assets/images/shape/shape-3.png';
import shapeFour from '../../assets/images/shape/shape-4.png';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeRtl({ className }) {
    return (
        <>
            <section className={`appie-hero-area kvs-hero-3d-section ${className || ''}`}>
                <AuroraShaderBackground theme="navy" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="appie-hero-content text-right">
                                <span style={{ color: '#8eeeff' }}>مرحبا بكم في Appie</span>
                                <h1 className="appie-title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate>
                                        قم بإدارة كل شيء ، في هذا النظام الجديد كليًا.
                                    </KineticText>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>
                                    مرحاض منديل بانكي فوق Duff jolly good cack brolly هو chinwag
                                    zonked أيام سعيدة مغمورة.
                                </p>
                                <ul>
                                    <li>
                                        <ShimmerCTA>
                                            <a href="#">
                                                <i className="fab fa-apple" /> تنزيل لنظام iOS
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                    <li>
                                        <ShimmerCTA>
                                            <a className="item-2" href="#">
                                                <i className="fab fa-google-play" /> تنزيل لنظام Android
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="appie-hero-thumb">
                                <div className="kvs-hero-3d-canvas-layer">
                                    <PhoneLocker3D triggerSelector=".appie-hero-area" />
                                </div>
                                <VelocityParallax speed={16} pitch={4}>
                                    <div className="thumb kvs-hero-glass-frame">
                                        <img src={heroThumbOne} alt="" />
                                    </div>
                                </VelocityParallax>
                                <div className="thumb-2">
                                    <img src={heroThumbTwo} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-shape-1">
                    <img src={shapeTwo} alt="" />
                </div>
                <div className="hero-shape-2">
                    <img src={shapeThree} alt="" />
                </div>
                <div className="hero-shape-3">
                    <img src={shapeFour} alt="" />
                </div>
            </section>
        </>
    );
}

export default HeroHomeRtl;
