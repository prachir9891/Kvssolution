import React from 'react';
import iconOne from '../../assets/images/icon/1.png';
import iconTwo from '../../assets/images/icon/2.png';
import iconThree from '../../assets/images/icon/3.png';
import iconFour from '../../assets/images/icon/4.png';
import { KineticText, Reveal3D, SpotlightCard3D } from '../Motion3D/index.js';

function ServicesHomeThree() {  
    return (
        <>
            <section className="appie-service-area appie-service-3-area pt-50 pb-50" id="service">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <Reveal3D className="appie-section-title text-center">
                                <h3 className="appie-title">
                                    <KineticText>What KVS Solutions Enables</KineticText>
                                </h3>
                                <p>
                                    Powerful tools to control, secure, and manage EMI-financed devices.

                                </p>
                            </Reveal3D>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center mt-30"
                                revealDirection="left"
                                revealDelay={0.05}
                            >
                                <div className="icon">
                                    <img src={iconOne} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Easy EMI Management</h4>
                                <p>Simple and intuitive controls to manage EMI rules and device access.
</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center item-2 mt-30"
                                revealDirection="center"
                                revealDelay={0.12}
                            >
                                <div className="icon">
                                    <img src={iconTwo} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">EMI System Integration</h4>
                                <p>Seamlessly integrates with lender and NBFC platforms.</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center item-3 mt-30"
                                revealDirection="center"
                                revealDelay={0.19}
                            >
                                <div className="icon">
                                    <img src={iconThree} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Automated Lock & Unlock
</h4>
                                <p>Devices lock automatically on EMI default and unlock after payment.

</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center item-4 mt-30"
                                revealDirection="right"
                                revealDelay={0.26}
                            >
                                <div className="icon">
                                    <img src={iconFour} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Secure EMI Enforcement
</h4>
                                <p>Enterprise-grade security to prevent misuse and unauthorized access.
</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                    </div>
                </div>
            </section>
        </>
    ); 
}

export default ServicesHomeThree;
