import React from 'react';
import useToggle from '../../Hooks/useToggle.js';
import BackToTop from '../BackToTop.jsx';
import SignupHomeEight from '../HomeEight/SignupHomeEight.jsx';
import TestimonialHomeEight from '../HomeEight/TestimonialHomeEight.jsx';
import WorkPartHomeEight from '../HomeEight/WorkPartHomeEight.jsx';
import FooterHomeOne from '../HomeOne/FooterHomeOne.jsx';
import FunFactHomeThree from '../HomeThree/FunFactHomeThree.jsx';
import Drawer from '../Mobile/Drawer.jsx';
import HeaderNews from '../News/HeaderNews.jsx';
import HeroNews from '../News/HeroNews.jsx';
import iconOne from '../../assets/images/icon/1.png';
import iconTwo from '../../assets/images/icon/2.png';
import iconThree from '../../assets/images/icon/3.png';
import iconFour from '../../assets/images/icon/4.png';
import { KineticText, Reveal3D, SpotlightCard3D } from '../Motion3D/index.js';

function AboutUsTwo() {
    const [drawer, drawerAction] = useToggle(false);
    return (
        <>
            <Drawer drawer={drawer} action={drawerAction.toggle} />
            <HeaderNews action={drawerAction.toggle} />
          <div style={{ color: "#ffffff" }}>
  <HeroNews
    title="Empower Your Retail Business"
    theme="amber"
    variant="torus"
    /*breadcrumb={[
      {
        link: "/for-distributors",
        title:
          "The Smart Retailer Dashboard to activate, assign, and manage EMI Locking Keys for customer devices — all in real time.",
      },
    ]}*/
  />
</div>

  <section className="appie-service-area appie-service-3-area pt-50 pb-50" id="service">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <Reveal3D className="appie-section-title text-center">
                                <h3 className="appie-title">
                                    <KineticText>What Safe EMI Locker Enables for Retailers</KineticText>
 </h3>
                                <p>
Everything you need to securely sell EMI-financed devices, reduce risk, and manage customers with ease.

                                </p>
                            </Reveal3D>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center mt-30"
                                spotlightColor="rgba(255, 153, 51, 0.24)"
                                revealDirection="left"
                                revealDelay={0.05}
                            >
                                <div className="icon">
                                    <img src={iconOne} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Retailer Key Wallet
</h4>
                                <p>Instant access to EMI locking keys allocated by your distributor.
</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center item-2 mt-30"
                                spotlightColor="rgba(255, 153, 51, 0.24)"
                                revealDirection="center"
                                revealDelay={0.12}
                            >
                                <div className="icon">
                                    <img src={iconTwo} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Customer Device Activation
t</h4>
                                <p>Activate EMI locking on customer devices at the time of sale.</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center item-3 mt-30"
                                spotlightColor="rgba(255, 153, 51, 0.24)"
                                revealDirection="center"
                                revealDelay={0.19}
                            >
                                <div className="icon">
                                    <img src={iconThree} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Real-Time EMI Lock Control
</h4>
                                <p>Automatic device locking on EMI default and instant unlocking after payment confirmation.

</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <SpotlightCard3D
                                className="appie-single-service appie-single-services-3 text-center item-4 mt-30"
                                spotlightColor="rgba(255, 153, 51, 0.24)"
                                revealDirection="right"
                                revealDelay={0.26}
                            >
                                <div className="icon">
                                    <img src={iconFour} alt="" loading="lazy" decoding="async" />
                                </div>
                                <h4 className="appie-title">Customer EMI Tracking
</h4>
                                <p>Track customer EMI status, device activity, and payment compliance in one place.
</p>
                                <a href="#">
                                    Read More <i className="fal fa-arrow-right" />
                                </a>
                            </SpotlightCard3D>
                        </div>
                    </div>
                </div>
            </section>            <FunFactHomeThree />
            <WorkPartHomeEight className="pt-100" />
            <TestimonialHomeEight />
            <SignupHomeEight />
            <FooterHomeOne className="appie-footer-about-area" />
            <BackToTop />
        </>
    );
}

export default AboutUsTwo;
