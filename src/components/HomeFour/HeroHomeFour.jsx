import React, { useState } from 'react';
import heroThumb from '../../assets/images/hero-thumb-6.png';
import PopupVideo from '../PopupVideo.jsx';
import {
    AuroraShaderBackground,
    KineticText,
    PhoneLocker3D,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function HeroHomeFour() {
    const [showVideo, setVideoValue] = useState(false);
    const handleShowVideo = (e) => {
        e.preventDefault();
        setVideoValue(!showVideo);
    };
    return (
        <>
            {showVideo && (
                <PopupVideo
                    videoSrc="//www.youtube.com/embed/EE7NqzhMDms?autoplay=1"
                    handler={(e) => handleShowVideo(e)}
                />
            )}
            <section className="appie-hero-area appie-hero-5-area appie-hero-3-area kvs-hero-3d-section">
                <AuroraShaderBackground theme="amber" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row  justify-content-center">
                        <div className="col-lg-10">
                            <div className="appie-hero-content text-center">
                                <h1 className="appie-title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate>
                                        Mobile Interaction Designs of January 2022
                                    </KineticText>
                                </h1>
                                <p style={{ color: 'rgba(226, 236, 255, 0.9)' }}>
                                    Jolly good excuse my french boot super my good sir cup of <br />
                                    char richard about chinwag.
                                </p>
                                <div className="hero-btns">
                                    <ShimmerCTA>
                                        <a className="main-btn" href="#">
                                            Get a Quote
                                        </a>
                                    </ShimmerCTA>
                                    <a
                                        onClick={(e) => handleShowVideo(e)}
                                        className="appie-video-popup"
                                        href="https://www.youtube.com/watch?v=EE7NqzhMDms"
                                    >
                                        <i className="fas fa-play"></i> Watch the trailer
                                    </a>
                                </div>
                                <div className="kvs-hero-3d-canvas-layer" style={{ height: '360px', marginTop: '30px' }}>
                                    <PhoneLocker3D triggerSelector=".appie-hero-5-area" />
                                </div>
                                <VelocityParallax speed={16} pitch={4}>
                                    <div className="thumb mt-40 kvs-hero-glass-frame" style={{ marginInline: 'auto', maxWidth: '520px', marginTop: '-40px' }}>
                                        <img src={heroThumb} alt="" />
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

export default HeroHomeFour;
