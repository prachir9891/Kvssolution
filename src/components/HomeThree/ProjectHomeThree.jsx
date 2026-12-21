import React from 'react';
import { BorderBeam, Reveal3D, ShimmerCTA } from '../Motion3D/index.js';

function ProjectHomeThree({ className }) {
    return (
        <>
            <section className={`appie-project-3-area ${className} `}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D
                                className="
                appie-project-3-box
                d-block d-md-flex
                justify-content-between
                align-items-center
              "
                            >
                                <BorderBeam active />
                                <h4 className="title">
                                    Start your project <br />
                                    with Appie.
                                </h4>
                                <ShimmerCTA>
                                    <a className="main-btn" href="#">
                                        Let’s Talk
                                    </a>
                                </ShimmerCTA>
                            </Reveal3D>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ProjectHomeThree;
