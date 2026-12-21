import React from 'react';
import IconOne from '../../assets/images/icon/1.png';
import IconTwo from '../../assets/images/icon/2.png';
import IconThree from '../../assets/images/icon/3.png';
import IconFour from '../../assets/images/icon/4.png';
import { KineticText, Reveal3D, SpotlightCard3D } from '../Motion3D/index.js';

function ServicesHomeOne({ className }) {
    return (
        <section className={`appie-service-area pt-90 pb-100 ${className || ''}`} id="service">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6">
                        <Reveal3D className="appie-section-title text-center">
                            <h3 className="appie-title">
                                <KineticText>Designed with</KineticText> <br /> <KineticText delay={0.15}>The applicant in mind.</KineticText>
                            </h3>
                            <p>The full monty spiffing good time no biggie cack grub fantastic. </p>
                        </Reveal3D>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-3 col-md-6">
                        <SpotlightCard3D className="appie-single-service text-center mt-30" revealDirection="left" revealDelay={0.05}>
                            <div className="icon">
                                <img src={IconOne} alt="" />
                                <span>1</span>
                            </div>
                            <h4 className="appie-title">Searching</h4>
                            <p>Mucker plastered bugger all mate morish are.</p>
                        </SpotlightCard3D>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <SpotlightCard3D className="appie-single-service text-center mt-30 item-2" revealDirection="center" revealDelay={0.12}>
                            <div className="icon">
                                <img src={IconTwo} alt="" />
                                <span>2</span>
                            </div>
                            <h4 className="appie-title">Designing</h4>
                            <p>Mucker plastered bugger all mate morish are.</p>
                        </SpotlightCard3D>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <SpotlightCard3D className="appie-single-service text-center mt-30 item-3" revealDirection="center" revealDelay={0.19}>
                            <div className="icon">
                                <img src={IconThree} alt="" />
                                <span>3</span>
                            </div>
                            <h4 className="appie-title">Building</h4>
                            <p>Mucker plastered bugger all mate morish are.</p>
                        </SpotlightCard3D>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <SpotlightCard3D className="appie-single-service text-center mt-30 item-4" revealDirection="right" revealDelay={0.26}>
                            <div className="icon">
                                <img src={IconFour} alt="" />
                                <span>4</span>
                            </div>
                            <h4 className="appie-title">Suporting</h4>
                            <p>Mucker plastered bugger all mate morish are.</p>
                        </SpotlightCard3D>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ServicesHomeOne;
