import React from 'react';
import projectThumb from '../../assets/images/project-thumb.png';
import { BorderBeam, KineticText, Reveal3D, ShimmerCTA, VelocityParallax } from '../Motion3D/index.js';

function ProjectHomeOne({ className }) {
    return (
        <>
            <section className={`appie-project-area pb-100 ${className || ''}`}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D
                                className="appie-project-box"
                            >
                                <BorderBeam active />
                                <div className="row">
                                    <div className="col-lg-6">
                                        <div className="appie-project-content">
                                            <h3 className="title">
                                                <KineticText>Start your project with appie.</KineticText>
                                            </h3>
                                            <p>We will email you only about this product.</p>
                                            <form action="#">
                                                <div className="input-box mt-30">
                                                    <input type="text" placeholder="Your Email" />
                                                    <ShimmerCTA>
                                                        <button type="button">Subscribe</button>
                                                    </ShimmerCTA>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                                <div className="appie-project-thumb">
                                    <VelocityParallax speed={14} pitch={3}>
                                        <img src={projectThumb} alt="" />
                                    </VelocityParallax>
                                </div>
                            </Reveal3D>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ProjectHomeOne;
