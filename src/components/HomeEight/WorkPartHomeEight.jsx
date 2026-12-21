import React from 'react';
import workThumb from '../../assets/images/how-it-work-thumb.png';
import { KineticText, Reveal3D, SpotlightCard3D, VelocityParallax } from '../Motion3D/index.js';

function WorkPartHomeEight() {
    return (
        <>
            <div className="appie-how-it-work-area pt-10 pb-100">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <VelocityParallax speed={18} pitch={4}>
                                <div className="how-it-work-thumb text-center">
                                    <img src={workThumb} alt="" loading="lazy" decoding="async" />
                                </div>
                            </VelocityParallax>
                        </div>
                        <div className="col-lg-6">
                            <Reveal3D className="appie-how-it-work-content">
                                <h2 className="title">
                                    <KineticText>How KVS Solutions Works</KineticText>
                                </h2>
                                <p>
                                   Safe EMI Locker follows a simple process to secure devices and ensure EMI compliance.

                                </p>
                                <div className="row">
                                    <div className="col-sm-6">
                                        <SpotlightCard3D className="how-it-work-box" revealDirection="left" revealDelay={0.05}>
                                            <span>1</span>
                                            <h5 className="title">
                                                Install <br />
                                                Safe EMI Locker

                                            </h5>
                                        </SpotlightCard3D>
                                    </div>
                                    <div className="col-sm-6">
                                        <SpotlightCard3D className="how-it-work-box" revealDirection="right" revealDelay={0.12}>
                                            <span>2</span>
                                            <h5 className="title">
                                                Register<br />
                                                Your Device
                                            </h5>
                                        </SpotlightCard3D>
                                    </div>
                                    <div className="col-sm-6">
                                        <SpotlightCard3D className="how-it-work-box" revealDirection="left" revealDelay={0.18}>
                                            <span>3</span>
                                            <h5 className="title">
                                                Link <br />
                                                EMI Details
                                            </h5>
                                        </SpotlightCard3D>
                                    </div>
                                    <div className="col-sm-6">
                                        <SpotlightCard3D className="how-it-work-box" revealDirection="right" revealDelay={0.24}>
                                            <span>4</span>
                                            <h5 className="title">
                                                Auto Lock &<br />
                                                Unlock

                                            </h5>
                                        </SpotlightCard3D>
                                    </div>
                                </div>
                            </Reveal3D>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default WorkPartHomeEight;
