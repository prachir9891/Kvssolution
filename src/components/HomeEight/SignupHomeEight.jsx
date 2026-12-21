import React from 'react';
import signupThumb from '../../assets/images/signup-thumb.png';
import { BorderBeam, KineticText, Reveal3D, ShimmerCTA, VelocityParallax } from '../Motion3D/index.js';

function SponserHomeEight({ className }) {
    return (
        <>
          <div className={`appie-signup-area ${className || ''}`}>
    <div className="container">
        <div className="row">
            <div className="col-lg-12">
                <Reveal3D className="appie-signup-box">
                    <BorderBeam active />
                    <span>No setup fee required</span>
                    <h3 className="title">
                        <KineticText>Get Started with KVS Solutions</KineticText>
                    </h3>
                    <form action="#">
                        <div className="input-box">
                            <input type="text" placeholder="Enter your full name" />
                        </div>
                        <div className="input-box">
                            <input type="email" placeholder="Enter your work email" />
                        </div>
                        <div className="input-box">
                            <ShimmerCTA>
                                <button type="submit">Sign Up</button>
                            </ShimmerCTA>
                        </div>
                        <div className="appie_checkbox_common checkbox_style2">
                            <div>
                                <input
                                    type="checkbox"
                                    name="checkbox2"
                                    id="checkbox4"
                                />
                                <label htmlFor="checkbox4">
                                    <span></span>By continuing, you agree to our{' '}
                                    <a href="#">Terms & Conditions.</a>
                                </label>
                            </div>
                        </div>
                    </form>
                    <div className="thumb">
                        <VelocityParallax speed={12} pitch={3}>
                            <img src={signupThumb} alt="" loading="lazy" decoding="async" />
                        </VelocityParallax>
                    </div>
                </Reveal3D>
            </div>
        </div>
    </div>
</div>

        </>
    );
}

export default SponserHomeEight;
