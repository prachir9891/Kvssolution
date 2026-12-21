import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import thumb from '../../assets/images/smart_emi_automation.png';
import shapeSix from '../../assets/images/shape/shape-6.png';
import shapeSeven from '../../assets/images/shape/shape-7.png';
import shapeEight from '../../assets/images/shape/shape-8.png';
import { ShimmerCTA, VelocityParallax } from '../Motion3D/index.js';

function FeaturesHomeOne({ className }) {
    const [tab, setTab] = useState('setting');
    const handleClick = (e, value) => {
        e.preventDefault();
        setTab(value);
    };

    const tabs = [
        { key: 'setting', id: 'v-pills-home-tab', controls: 'v-pills-home', icon: 'fas fa-cog', label: 'Settings' },
        { key: 'report', id: 'v-pills-profile-tab', controls: 'v-pills-profile', icon: 'fas fa-exclamation-triangle', label: 'Report' },
        { key: 'notice', id: 'v-pills-messages-tab', controls: 'v-pills-messages', icon: 'fas fa-bell', label: 'Safety Notices' },
        { key: 'app', id: 'v-pills-settings-tab', controls: 'v-pills-settings', icon: 'fas fa-lock', label: 'App-Level Device Lock' },
    ];

    return ( 
        <section className={`appie-features-area pt-100 ${className || ''}`} id="features">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-3">
                        <div className="appie-features-tabs-btn">
                            <div
                                className="nav flex-column nav-pills"
                                id="v-pills-tab"
                                role="tablist"
                                aria-orientation="vertical"
                            >
                                {tabs.map((item) => {
                                    const active = tab === item.key;
                                    return (
                                        <a
                                            key={item.key}
                                            onClick={(e) => handleClick(e, item.key)}
                                            className={`nav-link ${active ? 'active' : ''}`}
                                            id={item.id}
                                            data-toggle="pill"
                                            href={`#${item.controls}`}
                                            role="tab"
                                            aria-controls={item.controls}
                                            aria-selected={active}
                                            style={{ position: 'relative' }}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="kvs-feature-tab-indicator"
                                                    style={{
                                                        position: 'absolute',
                                                        left: 0,
                                                        top: '18%',
                                                        bottom: '18%',
                                                        width: '4px',
                                                        borderRadius: '999px',
                                                        background: 'linear-gradient(180deg, #46dff0, #ff9933)',
                                                    }}
                                                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <i className={item.icon} /> {item.label}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-9">
                        <div className="tab-content" id="v-pills-tabContent">
                            <AnimatePresence mode="wait">
                                {tab === 'setting' && (
                                    <motion.div
                                        key="setting"
                                        className="show active tab-pane fade"
                                        id="v-pills-home"
                                        role="tabpanel"
                                        aria-labelledby="v-pills-home-tab"
                                        initial={{ opacity: 0, rotateY: -12, scale: 0.96 }}
                                        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotateY: 12, scale: 0.96 }}
                                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ transformPerspective: 1000 }}
                                    >
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <VelocityParallax speed={16} pitch={5}>
                                                    <div className="appie-features-thumb text-center">
                                                        <div className="kvs-feature-3d-frame">
                                                            <img src={thumb} alt="" loading="lazy" decoding="async" />
                                                        </div>
                                                    </div>
                                                </VelocityParallax>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="appie-features-content">
                                                    <span>Smart EMI Automation</span>
                                                    <h3 className="title">
                                                        Seamless <br /> EMI Control Flow
                                                    </h3>
                                                    <p>
                                                       KVS Solutions ensure automatic device locking on EMI default and smooth unlocking once payment is completed.
                                                    </p>
                                                    <ShimmerCTA>
                                                        <Link className="main-btn" to="/about-us">
                                                            Learn More
                                                        </Link>
                                                    </ShimmerCTA>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                                {tab === 'report' && (
                                    <motion.div
                                        key="report"
                                        className="show active tab-pane fade"
                                        id="v-pills-profile"
                                        role="tabpanel"
                                        aria-labelledby="v-pills-profile-tab"
                                        initial={{ opacity: 0, rotateY: -12, scale: 0.96 }}
                                        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotateY: 12, scale: 0.96 }}
                                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ transformPerspective: 1000 }}
                                    >
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <VelocityParallax speed={16} pitch={5}>
                                                    <div className="appie-features-thumb text-center">
                                                        <div className="kvs-feature-3d-frame">
                                                            <img src={thumb} alt="" loading="lazy" decoding="async" />
                                                        </div>
                                                    </div>
                                                </VelocityParallax>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="appie-features-content">
                                                    <span>Custom Reacyions</span>
                                                    <h3 className="title">
                                                        Let the <br /> Conversation flow
                                                    </h3>
                                                    <p>
                                                        Car boot absolutely bladdered posh burke the
                                                        wireless mush some dodg.
                                                    </p>
                                                    <ShimmerCTA>
                                                        <a className="main-btn" href="#">
                                                            Learn More
                                                        </a>
                                                    </ShimmerCTA>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                                {tab === 'notice' && (
                                    <motion.div
                                        key="notice"
                                        className="show active tab-pane fade"
                                        id="v-pills-messages"
                                        role="tabpanel"
                                        aria-labelledby="v-pills-messages-tab"
                                        initial={{ opacity: 0, rotateY: -12, scale: 0.96 }}
                                        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotateY: 12, scale: 0.96 }}
                                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ transformPerspective: 1000 }}
                                    >
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <VelocityParallax speed={16} pitch={5}>
                                                    <div className="appie-features-thumb text-center">
                                                        <div className="kvs-feature-3d-frame">
                                                            <img src={thumb} alt="" loading="lazy" decoding="async" />
                                                        </div>
                                                    </div>
                                                </VelocityParallax>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="appie-features-content">
                                                    <span>Custom Reacyions</span>
                                                    <h3 className="title">
                                                        Let the <br /> Conversation flow
                                                    </h3>
                                                    <p>
                                                        Car boot absolutely bladdered posh burke the
                                                        wireless mush some dodg.
                                                    </p>
                                                    <ShimmerCTA>
                                                        <a className="main-btn" href="#">
                                                            Learn More
                                                        </a>
                                                    </ShimmerCTA>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                                {tab === 'app' && (
                                    <motion.div
                                        key="app"
                                        className="show active tab-pane fade"
                                        id="v-pills-settings"
                                        role="tabpanel"
                                        aria-labelledby="v-pills-settings-tab"
                                        initial={{ opacity: 0, rotateY: -12, scale: 0.96 }}
                                        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotateY: 12, scale: 0.96 }}
                                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ transformPerspective: 1000 }}
                                    >
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <VelocityParallax speed={16} pitch={5}>
                                                    <div className="appie-features-thumb text-center">
                                                        <div className="kvs-feature-3d-frame">
                                                            <img src={thumb} alt="" loading="lazy" decoding="async" />
                                                        </div>
                                                    </div>
                                                </VelocityParallax>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="appie-features-content">
                                                    <span>Custom Reacyions</span>
                                                    <h3 className="title">
                                                        Let the <br /> Conversation flow
                                                    </h3>
                                                    <p>
                                                        Car boot absolutely bladdered posh burke the
                                                        wireless mush some dodg.
                                                    </p>
                                                    <ShimmerCTA>
                                                        <a className="main-btn" href="#">
                                                            Learn More
                                                        </a>
                                                    </ShimmerCTA>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
            <div className="features-shape-1">
                <img src={shapeSix} alt="" />
            </div>
            <div className="features-shape-2">
                <img src={shapeSeven} alt="" />
            </div>
            <div className="features-shape-3">
                <img src={shapeEight} alt="" />
            </div>
        </section>
    );
}

export default FeaturesHomeOne;
