import React, { useState } from 'react';
import FunFactThumb from '../../assets/images/fun-fact-thumb.png';
import CounterUpCom from '../../lib/CounterUpCom.jsx';
import PopupVideo from '../PopupVideo.jsx';
import { BorderBeam, KineticText, Reveal3D, VelocityParallax } from '../Motion3D/index.js';

function FunFactHomeThree() {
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
            <section className="appie-fun-fact-area" id="fun-fact-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D className="appie-fun-fact-box">
                                <BorderBeam active />
                                <div className="row" style={{ position: 'relative', zIndex: 2 }}>
                                    <div className="col-lg-6">
                                        <div className="appie-fun-fact-content">
                                            <h3 className="title">
                                                <KineticText>Get Started with KVS Solutions.</KineticText>
                                            </h3>
                                            <p>
                                                Safe EMI Locker helps lenders and businesses protect financed devices through automated EMI-based locking.

                                            </p>
                                            <div className="row">
                                                <div className="col-sm-4">
                                                    <div className="appie-fun-fact-item">
                                                        <h4 className="title">
                                                            <CounterUpCom
                                                                endValue="700"
                                                                sectionSelect="fun-fact-area"
                                                            />
                                                            k
                                                        </h4>
                                                        <span>700k+
Devices Protected
s</span>
                                                    </div>
                                                </div>
                                                <div className="col-sm-4">
                                                    <div className="appie-fun-fact-item">
                                                        <h4 className="title">
                                                            <CounterUpCom
                                                                endValue="476"
                                                                sectionSelect="fun-fact-area"
                                                            />
                                                            +
                                                        </h4>
                                                        <span>Partner Institutions
</span>
                                                    </div>
                                                </div>
                                                <div className="col-sm-4">
                                                    <div className="appie-fun-fact-item">
                                                        <h4 className="title">
                                                            <CounterUpCom
                                                                endValue="30"
                                                                sectionSelect="fun-fact-area"
                                                            />
                                                            M
                                                        </h4>
                                                        <span>EMI-Managed Users
</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <VelocityParallax speed={14} pitch={3}>
                                            <div className="appie-fun-fact-play">
                                                <a
                                                    onClick={(e) => handleShowVideo(e)}
                                                    className="appie-video-popup"
                                                    href="https://www.youtube.com/watch?v=EE7NqzhMDms"
                                                >
                                                    <i className="fas fa-play" />
                                                </a>
                                                <img src={FunFactThumb} alt="" loading="lazy" decoding="async" />
                                            </div>
                                        </VelocityParallax>
                                    </div>
                                </div>
                            </Reveal3D>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default FunFactHomeThree;
