import React from 'react';
import blogImg1 from '../../assets/images/blog/B1.png';
import blogImg2 from '../../assets/images/blog/HowRetailer.png';
import blogImg3 from '../../assets/images/blog/implementing.png';
import blogImg4 from '../../assets/images/blog/emilocking.png';
import blogImg5 from '../../assets/images/blog/bestpractices.png';
import blogImg6 from '../../assets/images/blog/advanced.png';
import blogImg7 from '../../assets/images/blog/lockingkeys.png';
import blogImg8 from '../../assets/images/blog/integratingkeys.png';
import { Link } from "react-router-dom";
import { SpotlightCard3D } from '../Motion3D/index.js';
import { prefetchRoute } from '../../lib/routePrefetch.js';

function Blogs() {
    const pf = (to) => ({
        onMouseEnter: () => prefetchRoute(to),
        onFocus: () => prefetchRoute(to),
    });
    return (
        <>
            <div className="row">
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="left" revealDelay={0.05}>
                        <img src={blogImg1} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
                               <Link to="/blogs/securing-emi-transactions">                                    Securing EMI Transactions with Locking Keys for Distributors
</Link>

                               
                            </h3>
                           <Link className="read-more" to="/blogs/securing-emi-transactions">
  Read More <i className="fal fa-arrow-right"></i>
</Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="right" revealDelay={0.1}>
                        <img src={blogImg2} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
                               <Link to="/blogs/retailers-benefit-emi-locking">How Retailers Can Benefit from EMI Locking Keys</Link>

                                    
                              
                            </h3>
                          <Link className="read-more" to="/blogs/retailers-benefit-emi-locking">
  Read More <i className="fal fa-arrow-right"></i>
</Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="left" revealDelay={0.14}>
                        <img src={blogImg3} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                 </a>
                            </div>
                            <h3>
                                <Link to="/blogs/implementing-emi-locking-mechanisms"> Implementing EMI Locking Mechanisms for Secure Payments</Link>

                                   
                               
                            </h3>
                           <Link className="read-more" to="/blogs/implementing-emi-locking-mechanisms">
  Read More <i className="fal fa-arrow-right"></i>
</Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="right" revealDelay={0.18}>
                        <img src={blogImg4} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
<Link to="/blogs/emi-locking-guide">                                EMI Locking Keys: A Guide for Distributors and Retailers
</Link>
                                
                            </h3>
                            <Link className="read-more" to="/blogs/emi-locking-guide">
  Read More <i className="fal fa-arrow-right"></i>
</Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="left" revealDelay={0.1}>
                        <img src={blogImg5} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
                                <Link to="/blogs/best-practices-emi-locking">
                                    Best Practices for EMI Locking Keys in Retail
                                </Link>
                            </h3>
                            <Link className="read-more" to= "/blogs/best-practices-emi-locking">
                                Read More<i className="fal fa-arrow-right"></i>
                            </Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="right" revealDelay={0.14}>
                        <img src={blogImg6} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
<Link to="/blogs/advanced-emi-locking-features">                                    Advanced EMI Locking Features for Distributors
</Link>
                               
                            </h3>
                           <Link className="read-more" to="/blogs/best-practices-emi-locking">
  Read More <i className="fal fa-arrow-right"></i>
</Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="left" revealDelay={0.1}>
                        <img src={blogImg7} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
                                <Link to="/blogs/emi-locking-payment-security">EMI Locking Keys: Ensuring Payment Security</Link>
                            </h3>
                            <Link className="read-more" to="/blogs/emi-locking-payment-security">
                                Read More<i className="fal fa-arrow-right"></i>
                            </Link>
                        </div>
                    </SpotlightCard3D>
                </div>
                <div className="col-lg-6">
                    <SpotlightCard3D className="post-item-1" revealDirection="right" revealDelay={0.14}>
                        <img src={blogImg8} alt="" loading="lazy" decoding="async" />
                        <div className="b-post-details">
                            <div className="bp-meta">
                                <a href="#">
                                    <i className="fal fa-clock"></i>April 22, 2020
                                </a>
                                <a href="#">
                                    <i className="fal fa-comments"></i>6 Comments
                                </a>
                            </div>
                            <h3>
                                <Link to="/blogs/integrating-emi-locking-keys">  Integrating EMI Locking Keys into Retail Systems"</Link>
                                
                             </h3>
                            <Link className="read-more" to="/blogs/integrating-emi-locking-keys">
                                Read More<i className="fal fa-arrow-right"></i>
                            </Link>
                        </div>
                    </SpotlightCard3D>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-12">
                    <div className="bisylms-pagination">
                        <span className="current">01</span>
                        <a href="#">02</a>
                        <a className="next" href="#">
                            next<i className="fal fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Blogs;
