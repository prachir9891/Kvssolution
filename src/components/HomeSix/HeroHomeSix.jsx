import React from 'react';
import { motion } from 'framer-motion';
import heroThumb from '../../assets/images/ChatGPT Image Jan 9, 2026, 11_12 (1).png';
import heroDesktop from '../../assets/images/ChatGPT Image Jan 9, 2026, 11_44.png';
import heroMobile from '../../assets/images/Image Jan 9, 2026, 11_44.png';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeSix() {
    return (
        <>
            <section className="appie-hero-area appie-hero-6-area kvs-hero-3d-section">
                <AuroraShaderBackground theme="navy" />
                 <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="appie-hero-thumb-6">
                                <div className="kvs-hero-visual-deck">
                                    <div className="kvs-hero-3d-canvas-layer">
                                        <PhoneLocker3D triggerSelector=".appie-hero-6-area" />
                                    </div>
                                    <VelocityParallax speed={18} pitch={4}>
                                        <motion.div
                                            className="thumb hero-thumb-img kvs-hero-glass-frame"
                                            initial={{ opacity: 0, y: 28, rotateX: 10 }}
                                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <img src={heroDesktop} alt="Hero Desktop" className="hero-desktop-img" />
                                            <img src={heroMobile} alt="Hero Mobile" className="hero-mobile-img" />
                                        </motion.div>
                                    </VelocityParallax>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="appie-hero-content appie-hero-content-6">
                                <motion.span
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                >
                                    Welcome to KVS Solutions.
                                </motion.span>
                                <h1 className="appie-title">
                                    <KineticText immediate delay={0.18}>
                                        Secure your devices with KVS Solutions
                                    </KineticText>
                                </h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.42 }}
                                >
                                    KVS Solutions automatically locks the device if an EMI is missed and unlocks it instantly once payment is completed.
                                </motion.p>
                                <motion.ul
                                    initial={{ opacity: 0, y: 22 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.55 }}
                                >
                                   {/* <li>
                                        <a href="#">
                                            <i className="fab fa-apple"></i>
                                            <span>
                                                Available on the <span>App Store</span>
                                            </span>
                                        </a>
                                    </li>*/}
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
                                </motion.ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default HeroHomeSix;
