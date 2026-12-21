import React from 'react';
import { Link } from 'react-router-dom';
import BlogFour from '../../assets/images/Home.png';
import BlogFive from '../../assets/images/home2.png';
import BlogSix from '../../assets/images/home4.png';
import BlogSeven from '../../assets/images/homecommonmyth.png';
import { KineticText, Reveal3D, ShimmerCTA, SpotlightCard3D } from '../Motion3D/index.js';
import { prefetchRoute } from '../../lib/routePrefetch.js';

function BlogHomeThree() {
    const blogPrefetch = (path) => ({
        onMouseEnter: () => prefetchRoute(path),
        onFocus: () => prefetchRoute(path),
    });

    return (
        <>
            <section className="appie-blog-3-area pt-90 pb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D className="appie-section-title text-center">
                                <h3 className="appie-title">
                                    <KineticText>Latest Updates & Insights</KineticText>
                                </h3>
                                <p>News, guides, and insights on EMI security and device protection.
</p>
                            </Reveal3D>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6">
                            <SpotlightCard3D
                                className="appie-blog-item-3 mt-30"
                                revealDirection="left"
                                revealDelay={0.04}
                            >
                                <div className="thumb">
                                    <img src={BlogFour} alt="" loading="lazy" decoding="async" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link
                                            to="/blogs/how-emi-locking-protects-financed-devices"
                                            {...blogPrefetch('/blogs/how-emi-locking-protects-financed-devices')}
                                        >
                                            How EMI Locking Protects Financed Devices
                                        </Link>
                                    </h5>
                                    <div className="meta-item">
                                        <ul>
                                            <li>
                                                <i className="fal fa-clock" /> July 14, 2022
                                            </li>
                                            <li>
                                                <i className="fal fa-comments" /> July 14, 2022
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-6">
                            <SpotlightCard3D
                                className="appie-blog-item-3 mt-30"
                                revealDirection="right"
                                revealDelay={0.08}
                            >
                                <div className="thumb">
                                    <img src={BlogFive} alt="" loading="lazy" decoding="async" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link
                                            to="/blogs/inside-safe-emi-locker-smart-device-locking-explained"
                                            {...blogPrefetch('/blogs/inside-safe-emi-locker-smart-device-locking-explained')}
                                        >
                                            Inside Safe EMI Locker: Smart Device Locking Explained
                                        </Link>
                                    </h5>
                                    <div className="meta-item">
                                        <ul>
                                            <li>
                                                <i className="fal fa-clock" /> July 14, 2022
                                            </li>
                                            <li>
                                                <i className="fal fa-comments" /> July 14, 2022
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-6">
                            <SpotlightCard3D
                                className="appie-blog-item-3 mt-30"
                                revealDirection="left"
                                revealDelay={0.12}
                            >
                                <div className="thumb">
                                    <img src={BlogSix} alt="" loading="lazy" decoding="async" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link
                                            to="/blogs/the-technology-behind-emi-based-device-control"
                                            {...blogPrefetch('/blogs/the-technology-behind-emi-based-device-control')}
                                        >
                                            The Technology Behind EMI-Based Device Control
                                        </Link>
                                    </h5>
                                    <div className="meta-item">
                                        <ul>
                                            <li>
                                                <i className="fal fa-clock" /> July 14, 2022
                                            </li>
                                            <li>
                                                <i className="fal fa-comments" /> July 14, 2022
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-6">
                            <SpotlightCard3D
                                className="appie-blog-item-3 mt-30"
                                revealDirection="right"
                                revealDelay={0.16}
                            >
                                <div className="thumb">
                                    <img src={BlogSeven} alt="" loading="lazy" decoding="async" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link
                                            to="/blogs/common-myths-about-emi-locking-systems"
                                            {...blogPrefetch('/blogs/common-myths-about-emi-locking-systems')}
                                        >
                                            Common Myths About EMI Locking Systems
                                        </Link>
                                    </h5>
                                    <div className="meta-item">
                                        <ul>
                                            <li>
                                                <i className="fal fa-clock" /> July 14, 2022
                                            </li>
                                            <li>
                                                <i className="fal fa-comments" /> July 14, 2022
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-12">
                            <div className="blog-btn text-center mt-60">
                                <ShimmerCTA>
                                    <Link className="main-btn" to="/blogs" {...blogPrefetch('/blogs')}>
                                        View All Posts <i className="fal fa-arrow-right" />
                                    </Link>
                                </ShimmerCTA>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default BlogHomeThree;
