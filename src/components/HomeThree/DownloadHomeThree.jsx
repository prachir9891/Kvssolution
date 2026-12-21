import React from 'react';
import downloadThumb from '../../assets/images/kvs2_cropped.png';//or use kvs2.png
import { KineticText, Reveal3D, ShimmerCTA, SpotlightCard3D, VelocityParallax } from '../Motion3D/index.js';

function DownloadHomeThree({ className }) {
  return (
    <>
      <section
        className={`appie-download-3-area pt-100 ${className || ''}`}
        id="download"
      >
        <div className="container">
          {/* Section Heading */}
          <div className="row">
            <div className="col-lg-12">
              <Reveal3D className="appie-section-title text-center">
                <h3 className="appie-title">
                  <KineticText>Download KVS Solutions Today</KineticText>
                </h3>
                <p>Get the Android app for secure EMI-based device protection.</p>
              </Reveal3D>
            </div>
          </div>

          {/* Centered Android Box */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <div
              className="col-lg-6 col-md-8 col-sm-10"
              style={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <SpotlightCard3D
                className="appie-download-3-box mt-30"
                beamAlways
                maxTilt={9}
                spotlightColor="rgba(70, 223, 240, 0.24)"
                style={{
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <div className="content">
                  <h4 className="title">Android</h4>
                  <p>Download KVS Solutions
 — it's free.</p>

                  <ShimmerCTA>
                    <a
                      className="main-btn"
                      href="#"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                    >
                      <i className="fab fa-google-play" />
                      Download for Android
                    </a>
                  </ShimmerCTA>
                </div>

                <div className="thumb" style={{ marginTop: '24px' }}>
                  <VelocityParallax speed={12} pitch={4}>
                    <div className="kvs-pedestal-wrap">
                      <span className="kvs-pedestal-halo" aria-hidden="true" />
                      <img
                        src={downloadThumb}
                        alt="Download Android App"
                        loading="lazy"
                        decoding="async"
                        style={{
                          maxWidth: '100%',
                          height: 'auto',
                          position: 'relative',
                          zIndex: 2,
                        }}
                      />
                    </div>
                  </VelocityParallax>
                </div>
              </SpotlightCard3D>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default DownloadHomeThree;
