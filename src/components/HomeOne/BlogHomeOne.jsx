import React from 'react';
import { Link } from 'react-router-dom';
import blogOne from '../../assets/images/blog-1.jpg';
import blogTwo from '../../assets/images/blog-2.jpg';
import blogThree from '../../assets/images/blog-3.jpg';
import { KineticText, Reveal3D, SpotlightCard3D } from '../Motion3D/index.js';

function BlogHomeOne({ className }) {
    return (
        <>
            <section className={`appie-blog-area pt-90 pb-95 ${className || ''}`}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D className="appie-section-title text-center">
                                <h3 className="appie-title">
                                    <KineticText>Latest blog posts</KineticText>
                                </h3>
                                <p>Different layouts and styles for team sections.</p>
                            </Reveal3D>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <SpotlightCard3D
                                className="appie-blog-item mt-30"
                                revealDirection="left"
                                revealDelay={0.05}
                            >
                                <div className="thumb">
                                    <img src={blogOne} alt="" />
                                </div>
                                <div className="content">
                                    <div className="blog-meta">
                                        <ul>
                                            <li>March 10, 2022</li>
                                            <li>
                                                <a href="#">Saas & App</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <h3 className="title">
                                        <Link to="/news/single-news">
                                            Introducing New Apps Design for our iOS App
                                        </Link>
                                    </h3>
                                    <a href="#">
                                        Learn More <i className="fal fa-arrow-right" />
                                    </a>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <SpotlightCard3D
                                className="appie-blog-item mt-30"
                                revealDirection="center"
                                revealDelay={0.14}
                            >
                                <div className="thumb">
                                    <img src={blogTwo} alt="" />
                                </div>
                                <div className="content">
                                    <div className="blog-meta">
                                        <ul>
                                            <li>March 10, 2022</li>
                                            <li>
                                                <a href="#">Saas & App</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <h3 className="title">
                                        <Link to="/news/single-news">
                                            How to bring Dolce to your company
                                        </Link>
                                    </h3>
                                    <a href="#">
                                        Learn More <i className="fal fa-arrow-right" />
                                    </a>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <SpotlightCard3D
                                className="appie-blog-item mt-30"
                                revealDirection="right"
                                revealDelay={0.22}
                            >
                                <div className="thumb">
                                    <img src={blogThree} alt="" />
                                </div>
                                <div className="content">
                                    <div className="blog-meta">
                                        <ul>
                                            <li>March 10, 2022</li>
                                            <li>
                                                <a href="#">Saas & App</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <h3 className="title">
                                        <Link to="/news/single-news">
                                            17 Effective Ways to Monetize Mobile Apps
                                        </Link>
                                    </h3>
                                    <a href="#">
                                        Learn More <i className="fal fa-arrow-right" />
                                    </a>
                                </div>
                            </SpotlightCard3D>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default BlogHomeOne;
