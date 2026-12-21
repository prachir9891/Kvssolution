import React from 'react';
import counterIconOne from '../../assets/images/icon/counter-icon-1.svg';
import counterIconTwo from '../../assets/images/icon/counter-icon-2.svg';
import counterIconThree from '../../assets/images/icon/counter-icon-3.svg';
import counterIconFour from '../../assets/images/icon/counter-icon-4.svg';
import CounterUpCom from '../../lib/CounterUpCom.jsx';
import { KineticText, Reveal3D, SpotlightCard3D } from '../Motion3D/index.js';

function CounterArea({ style }) {
    return (
        <>
            <section className="appie-counter-area pt-90 pb-100" id="counter" style={style}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D className="appie-section-title">
                                <h3 className="appie-title">
                                    <KineticText>How Safe EMI Locker Works</KineticText>
                                </h3>
                                <p>
A simple and secure process that protects devices when EMI payments are missed.
                                </p>
                            </Reveal3D>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-counter mt-30"
                                beam={false}
                                maxTilt={8}
                                revealDirection="left"
                                revealDelay={0.04}
                                spotlightColor="rgba(70, 223, 240, 0.18)"
                            >
                                <div className="counter-content">
                                    <div className="icon">
                                        <img src={counterIconOne} alt="" loading="lazy" decoding="async" />
                                    </div>
                                    <h3 className="title">
                                        <span className="counter-item">
                                            <CounterUpCom endValue={100} sectionSelect="counter" />
                                        </span>
                                        k+
                                    </h3>
                                    <p>Devices Protected</p>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-counter mt-30 item-2"
                                beam={false}
                                maxTilt={8}
                                revealDirection="center"
                                revealDelay={0.08}
                                spotlightColor="rgba(255, 153, 51, 0.18)"
                            >
                                <div className="counter-content">
                                    <div className="icon">
                                        <img src={counterIconTwo} alt="" loading="lazy" decoding="async" />
                                    </div>
                                    <h3 className="title">
                                        <span className="counter-item">
                                            <CounterUpCom endValue={108} sectionSelect="counter" />
                                        </span>
                                        +
                                    </h3>
                                    <p>Partner Lenders</p>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-counter mt-30 item-3"
                                beam={false}
                                maxTilt={8}
                                revealDirection="center"
                                revealDelay={0.12}
                                spotlightColor="rgba(58, 176, 148, 0.18)"
                            >
                                <div className="counter-content">
                                    <div className="icon">
                                        <img src={counterIconThree} alt="" loading="lazy" decoding="async" />
                                    </div>
                                    <h3 className="title">
                                        <span className="counter-item">
                                            <CounterUpCom endValue={307} sectionSelect="counter" />
                                        </span>
                                        +
                                    </h3>
                                    <p>Cities Covered
</p>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-counter mt-30 item-4"
                                beam={false}
                                maxTilt={8}
                                revealDirection="right"
                                revealDelay={0.16}
                                spotlightColor="rgba(234, 76, 137, 0.18)"
                            >
                                <div className="counter-content">
                                    <div className="icon">
                                        <img src={counterIconFour} alt="" loading="lazy" decoding="async" />
                                    </div>
                                    <h3 className="title">
                                        <span className="counter-item">
                                            <CounterUpCom endValue={725} sectionSelect="counter" />
                                        </span>
                                        k+
                                    </h3>
                                    <p>Active EMI Users
</p>
                                </div>
                            </SpotlightCard3D>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default CounterArea;
