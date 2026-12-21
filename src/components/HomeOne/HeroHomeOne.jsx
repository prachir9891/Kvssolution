import React from 'react';
import { motion } from 'framer-motion';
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

function HeroHomeOne({ className }) {
    const isDark = Boolean(className && className.includes('dark'));
    return (
        <>
            <section className={`appie-hero-area kvs-hero-3d-section ${className || ''}`}>
                <AuroraShaderBackground theme={isDark ? 'dark' : 'navy'} />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="appie-hero-content">
                                <span style={{ color: '#8eeeff' }}>Welcome To Appie</span>
                                <h1 className="appie-title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate delay={0.12}>
                                        Manage it all, in this all new system.
                                    </KineticText>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>
                                    Hanky panky lavatory up the duff jolly good cack brolly is
                                    chinwag zonked happy days sloshed.
                                </p>
                                <ul>
                                    <li>
                                        <ShimmerCTA>
                                            <a href="#">
                                                <i className="fab fa-apple" /> Download for iOS
                                            </a>
                                        </ShimmerCTA>
                                    </li>
                                    <li>
                                        <ShimmerCTA>
                                            <a className="item-2" href="#">
                                                <i className="fab fa-google-play" /> Download for
                                                Android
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
                                    <motion.div
                                        className="thumb kvs-hero-glass-frame"
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.7 }}
                                    >
                                        <img src={heroThumbOne} alt="" />
                                    </motion.div>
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

export default HeroHomeOne;
