import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BorderBeam, KineticText, Reveal3D, ShimmerCTA, useMotion3D } from '../Motion3D/index.js';

const SERVICE_CARDS = [
    {
        itemClass: '',
        icon: 'fas fa-bolt',
        accent: '#2eacfc',
        title: 'Real-Time EMI Monitoring',
        description:
            'Continuously tracks EMI payment status to instantly detect missed or delayed payments.',
    },
    {
        itemClass: 'item-2',
        icon: 'fas fa-home',
        accent: '#ea4c89',
        title: 'Device-Level Control',
        description:
            'Each financed device is securely linked to its EMI status for precise and individual control.',
    },
    {
        itemClass: 'item-3',
        icon: 'fas fa-link',
        accent: '#3578ff',
        title: 'Secure System Integration',
        description:
            'Seamlessly integrates with lender and NBFC systems to sync EMI and customer data securely.',
    },
    {
        itemClass: 'item-4',
        icon: 'fas fa-bell',
        accent: '#f67741',
        title: 'Smart Payment Alerts',
        description:
            'Automatically sends reminders and notifications before and after EMI due dates.',
    },
    {
        itemClass: 'item-5',
        icon: 'fas fa-cog',
        accent: '#6a88f7',
        title: 'Automatic Lock & Unlock',
        description:
            'Locks the device on EMI default and unlocks it instantly once payment is completed.',
    },
    {
        itemClass: 'item-6',
        icon: 'fas fa-lock',
        accent: '#3ab094',
        title: 'Enterprise-Grade Security',
        description:
            'Ensures high-level security and prevents unauthorized access or device misuse.',
    },
];

function ServicesHomeTwo({ className }) {
    const { reducedMotion } = useMotion3D();
    const [flippedIndex, setFlippedIndex] = useState(null);

    const toggleFlip = (idx) => {
        if (reducedMotion) return;
        setFlippedIndex((prev) => (prev === idx ? null : idx));
    };

    return (
        <>
            <section className={`appie-services-2-area pb-100 ${className || ''}`} id="service">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-6 col-md-8">
                            <Reveal3D className="appie-section-title">
                                <h3 className="appie-title">
                                    <KineticText>How KVS Solutions Work</KineticText>
                                </h3>
                                <p>
KVS Solutions follows a simple and secure process to protect devices against EMI defaults.                                </p>
                            </Reveal3D>
                        </div>
                        <div className="col-lg-6 col-md-4">
                            <div className="appie-section-title text-right">
                                <ShimmerCTA>
                                    <a className="main-btn" href="#">
                                        View all Features <i className="fal fa-arrow-right" />
                                    </a>
                                </ShimmerCTA>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {SERVICE_CARDS.map((card, idx) => {
                            const isFlipped = flippedIndex === idx;
                            return (
                                <div className="col-lg-4 col-md-6" key={card.title}>
                                    <motion.div
                                        className={`kvs-flip-scene mt-30 ${isFlipped ? 'is-flipped' : ''}`}
                                        data-cursor="card"
                                        style={{ '--kvs-card-accent': card.accent }}
                                        initial={
                                            reducedMotion
                                                ? false
                                                : { opacity: 0, rotateY: -78, y: 24, scale: 0.94 }
                                        }
                                        whileInView={
                                            reducedMotion
                                                ? undefined
                                                : { opacity: 1, rotateY: 0, y: 0, scale: 1 }
                                        }
                                        viewport={{ once: true, amount: 'some' }}
                                        transition={{
                                            duration: 0.55,
                                            delay: (idx % 3) * 0.08,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        onClick={(e) => {
                                            if (e.target.closest('a')) return;
                                            toggleFlip(idx);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.target.closest('a')) return;
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                toggleFlip(idx);
                                            }
                                        }}
                                        tabIndex={0}
                                        role="button"
                                        aria-pressed={isFlipped}
                                    >
                                        <div className="kvs-flip-inner">
                                            {/* FRONT FACE */}
                                            <div className={`appie-single-service-2 kvs-flip-face kvs-flip-front ${card.itemClass}`}>
                                                <div className="icon">
                                                    <i className={card.icon} />
                                                </div>
                                                <h4 className="title">{card.title}</h4>
                                                <p>{card.description}</p>
                                                <a href="#">
                                                    Read Mor <i className="fal fa-arrow-right" />
                                                </a>
                                            </div>

                                            {/* BACK FACE */}
                                            <div className={`appie-single-service-2 kvs-flip-face kvs-flip-back ${card.itemClass}`} aria-hidden="true">
                                                <BorderBeam active />
                                                <div className="icon">
                                                    <i className={card.icon} />
                                                </div>
                                                <h4 className="title">{card.title}</h4>
                                                <p>{card.description}</p>
                                                <a href="#">
                                                    Read Mor <i className="fal fa-arrow-right" />
                                                </a>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}

export default ServicesHomeTwo;
