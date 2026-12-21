import React, {useEffect, useRef, useState} from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';   
import 'slick-carousel/slick/slick.css';
import "yet-another-react-lightbox/styles.css";
import shape12 from '../../assets/images/shape/shape-12.png';
import shape13 from '../../assets/images/shape/shape-13.png';
import shape14 from '../../assets/images/shape/shape-14.png';
import shape15 from '../../assets/images/shape/shape-15.png';
import showCaseOne from '../../assets/images/rajesh.png';
import showCaseTwo from '../../assets/images/mykeys.png';
import showCaseThree from '../../assets/images/amit.png';
import showCaseFour from '../../assets/images/support.png';
import showCaseFive from '../../assets/images/Body (5) (1).png';
import Lightbox from "yet-another-react-lightbox";
import { KineticText, Reveal3D, useMotion3D } from '../Motion3D/index.js';

function ShowCaseHomeThree() {
    const [open, setOpen] = useState(false);
    const [photoIndex, setIndex] = useState(0);
    const { lockScroll, unlockScroll } = useMotion3D();

    useEffect(() => {
        if (open) {
            lockScroll();
            return () => unlockScroll();
        }
        return undefined;
    }, [open, lockScroll, unlockScroll]);
    const popupHandler = (value) => {
        setIndex(value);
        setOpen(!open);
    };
    const sliderRef = useRef();
    const settings = {
        autoplay: true,
        arrows: false,
        dots: true,
        centerMode: true,
        centerPadding: '0px',
        slidesToShow: 4,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };
    return (
        <>
            <section className="appie-showcase-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <Reveal3D className="appie-section-title text-center">
                                <h3 className="appie-title">
                                    <KineticText>Creative app showcase</KineticText>
                                </h3>
                                <p>The app provides design and digital marketing.</p>
                            </Reveal3D>
                        </div>
                    </div>
                    <Reveal3D delay={0.12} className="row appie-showcase-slider">
                        <div className="col-lg-12">
                            <Slider ref={sliderRef} {...settings}>
                                <div onClick={() => popupHandler(0)}>
                                    <div className="appie-showcase-item mt-30">
                                        <a className="appie-image-popup">
                                            <img src={showCaseOne} alt="" loading="lazy" decoding="async" />
                                        </a>
                                    </div>
                                </div>
                                <div onClick={() => popupHandler(1)}>
                                    <div className="appie-showcase-item mt-30">
                                        <a className="appie-image-popup">
                                            <img src={showCaseTwo} alt="" loading="lazy" decoding="async" />
                                        </a>
                                    </div>
                                </div>
                                <div onClick={() => popupHandler(2)}>
                                    <div className="appie-showcase-item mt-30">
                                        <a className="appie-image-popup">
                                            <img src={showCaseThree} alt="" loading="lazy" decoding="async" />
                                        </a>
                                    </div>
                                </div>
                                <div onClick={() => popupHandler(3)}>
                                    <div className="appie-showcase-item mt-30">
                                        <a className="appie-image-popup">
                                            <img src={showCaseFour} alt="" loading="lazy" decoding="async" />
                                        </a>
                                    </div>
                                </div>
                                <div onClick={() => popupHandler(4)}>
                                    <div className="appie-showcase-item mt-30">
                                        <a className="appie-image-popup">
                                            <img src={showCaseFive} alt="" loading="lazy" decoding="async" />
                                        </a>
                                    </div>
                                </div>
                            </Slider>
                        </div>
                    </Reveal3D>
                </div>
                <div className="showcase-shape-1">
                    <img src={shape14} alt="" />
                </div>
                <div className="showcase-shape-2">
                    <img src={shape13} alt="" />
                </div>
                <div className="showcase-shape-3">
                    <img src={shape12} alt="" />
                </div>
                <div className="showcase-shape-4">
                    <img src={shape15} alt="" />
                </div>
            </section>
            <Lightbox
                index={photoIndex}
                open={open}
                close={() => setOpen(false)}
                slides={[
                    {
                        src:showCaseOne
                    },
                    {
                        src:showCaseTwo
                    },
                    {
                        src:showCaseThree
                    },
                    {
                        src:showCaseFour
                    },
                    {
                        src:showCaseFive
                    },
                ]}
            />
        </>
    );
}

export default ShowCaseHomeThree;
