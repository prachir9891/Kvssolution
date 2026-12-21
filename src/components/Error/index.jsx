import React from 'react';
import { useNavigate } from 'react-router-dom';
import Svg from './Svg.jsx';
import {
    AuroraShaderBackground,
    BorderBeam,
    KineticText,
    Section3DCanvas,
    ShimmerCTA,
    VelocityParallax,
} from '../Motion3D/index.js';

function Error() {
    const history = useNavigate();
    const goBack = (e) => {
        e.preventDefault();
        history(-1);
    };

    return (
        <>
            <div className="appie-error-area kvs-error-3d-stage">
                <AuroraShaderBackground theme="dark" />
                <div className="kvs-banner-depth-grid" aria-hidden="true" />
                <div className="kvs-banner-sculpture-wrap" aria-hidden="true">
                    <Section3DCanvas variant="shield" theme="navy" />
                </div>
                <div className="container" style={{ position: 'relative', zIndex: 3 }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <div className="appie-error-content text-center kvs-error-glass-card">
                                <BorderBeam active />
                                <VelocityParallax speed={12} pitch={4}>
                                    <Svg />
                                </VelocityParallax>
                                <span>Sorry!</span>
                                <h3 className="title">
                                    <KineticText immediate>The page can’t be found.</KineticText>
                                </h3>
                                <p>
                                    The page you're looking for isn't available. Use the go back
                                    button below
                                </p>
                                <ShimmerCTA>
                                    <a onClick={(e) => goBack(e)} href="#">
                                        Go Back <i className="fal fa-arrow-right"></i>
                                    </a>
                                </ShimmerCTA>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Error;
