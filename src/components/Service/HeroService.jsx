import React from 'react';
import thumb from '../../assets/images/fun-fact-thumb.png';
import { AuroraShaderBackground, KineticText, Section3DCanvas, VelocityParallax } from '../Motion3D/index.js';

function HeroService() {
    return (
        <>
            <div className="appie-page-title-area appie-page-service-title-area kvs-page-banner-3d">
                <AuroraShaderBackground theme="navy" />
                <div className="kvs-banner-depth-grid" aria-hidden="true" />
                <div className="kvs-banner-sculpture-wrap" aria-hidden="true">
                    <Section3DCanvas variant="torus" theme="navy" />
                </div>
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="appie-page-title-item">
                                <span style={{ color: '#8eeeff' }}>Fast Development</span>
                                <h3 className="title" style={{ color: '#ffffff' }}>
                                    <KineticText immediate>Simple but effective,</KineticText> <br />{' '}
                                    <KineticText immediate delay={0.14}>effortless yet powerful.</KineticText>
                                </h3>
                                <VelocityParallax speed={14} pitch={3}>
                                    <div className="thumb">
                                        <img src={thumb} alt="" />
                                    </div>
                                </VelocityParallax>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default HeroService;
