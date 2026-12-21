import React, { useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import user from '../../assets/images/testimonial-user-1.png';
import user2 from '../../assets/images/testimonial-user-2.png';
import user3 from '../../assets/images/Testimonial/testimonial_1.png';
import user4 from '../../assets/images/Testimonial/testimonial_2.png';
import user5 from '../../assets/images/Testimonial/testimonial_3.png';  
import user6 from '../../assets/images/Testimonial/testimonial_4.png';
import { KineticText, Reveal3D } from '../Motion3D/index.js';
function TestimonialHomeEight() {
    const articleCarosel = useRef();
    const peopleCarosel = useRef();
    const sliderNext = () => {
        articleCarosel.current.slickNext();
        peopleCarosel.current.slickNext(); 
    };
    const sliderPrev = () => {
        articleCarosel.current.slickPrev();
        peopleCarosel.current.slickPrev();
    };
    const settingsForArticle = {
        autoplay: false,
        arrows: false,
        dots: false,
        slidesToShow: 1,
        slidesToScroll: 1,
    };
    const settingsForPeople = {
        centerMode: true,
        centerPadding: '0px',
        autoplay: false,
        arrows: false,
        dots: false,
        slidesToShow: 5,
        slidesToScroll: 1,
    };
    return (
        <>
            <div className="appie-testimonial-about-area pb-45 pt-45">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <Reveal3D className="appie-section-title text-center">
                                <h3 className="appie-title">
                                    <KineticText>What Our Partners Say</KineticText>
                                </h3>
                                <p>Trusted by lenders and businesses using KVS Solutions.</p>
                            </Reveal3D>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div
                                className="testimonial-about-slider-active"
                                style={{ position: 'relative' }}
                            >
                                <span
                                    onClick={sliderPrev}
                                    className="prev slick-arrow"
                                    style={{ display: 'block' }}
                                >
                                    <i className="fal fa-arrow-left"></i>
                                </span>
                                <Slider {...settingsForArticle} ref={articleCarosel}>
                                    <div className="testimonial-parent-item">
                                        <div className="testimonial-box">
                                            <div className="icon">
                                                <i className="fas fa-quote-left"></i>
                                            </div>
                                            <div className="ratings-icon">
                                                <ul>
                                                    <li>
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                    <li>
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                    <li>
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                    <li>
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                    <li>
                                                        <i className="fas fa-star"></i>
                                                    </li>
                                                </ul>
                                            </div>
                                            <p> 
                                                KVS Solutions has significantly reduced EMI defaults by automatically locking devices and restoring access immediately after payment. The system is reliable, secure, and easy to manage.

                                            </p>
                                        </div>
                                    </div>
                                  <div className="testimonial-parent-item">
    <div className="testimonial-box">
        <div className="icon">
            <i className="fas fa-quote-left"></i>
        </div>
        <div className="ratings-icon">
            <ul>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
            </ul>
        </div>
        <p>
            KVS Solutions helped us significantly reduce payment defaults by
            automatically locking devices and restoring access instantly after
            EMI payment completion.
        </p>
    </div>
</div>

<div className="testimonial-parent-item">
    <div className="testimonial-box">
        <div className="icon">
            <i className="fas fa-quote-left"></i>
        </div>
        <div className="ratings-icon">
            <ul>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
            </ul>
        </div>
        <p>
            The EMI-based locking system is reliable and easy to manage.
            It has improved EMI recovery while maintaining a smooth user experience.
        </p>
    </div>
</div>

<div className="testimonial-parent-item">
    <div className="testimonial-box">
        <div className="icon">
            <i className="fas fa-quote-left"></i>
        </div>
        <div className="ratings-icon">
            <ul>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
            </ul>
        </div>
        <p>
            KVS Solutions gives us complete control over financed devices
            and ensures EMI compliance without manual intervention.
        </p>
    </div>
</div>

<div className="testimonial-parent-item">
    <div className="testimonial-box">
        <div className="icon">
            <i className="fas fa-quote-left"></i>
        </div>
        <div className="ratings-icon">
            <ul>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
            </ul>
        </div>
        <p>
            The automated lock and unlock process has streamlined our EMI
            operations and reduced operational risk significantly.
        </p>
    </div>
</div>

<div className="testimonial-parent-item">
    <div className="testimonial-box">
        <div className="icon">
            <i className="fas fa-quote-left"></i>
        </div>
        <div className="ratings-icon">
            <ul>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>  
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
            </ul>
        </div>
        <p>
            KVS Solutions is a dependable solution for lenders looking to
            protect devices while ensuring timely EMI payments.
        </p>
    </div>
</div>

                                </Slider>
                                <span
                                    onClick={sliderNext}
                                    className="next slick-arrow"
                                    style={{ display: 'block' }}
                                >
                                    <i className="fal fa-arrow-right"></i>
                                </span>
                            </div>
                        </div>
                       <div className="col-lg-4 col-md-8 col-sm-10">
    <div className="testimonial-box-about-slider-small-active">
        <Slider {...settingsForPeople} ref={peopleCarosel}>
            <div className="item">
                <div className="thumb">
                    <img src={user} alt="" />
                </div>
                <div className="content text-center">
                    <h5 className="title">Operations Manager</h5>
                    <span>NBFC Partner</span>
                </div>
            </div>
            <div className="item">
                <div className="thumb">
                    <img src={user2} alt="" />
                </div>
                <div className="content text-center">
                    <h5 className="title">Risk Control Head</h5>
                    <span>Finance Company</span>
                </div>
            </div>
            <div className="item">
                <div className="thumb">
                    <img src={user3} alt="" />
                </div>
                <div className="content text-center">
                    <h5 className="title">Product Lead</h5>
                    <span>EMI Solutions Team</span>
                </div>
            </div>
            <div className="item">
                <div className="thumb">
                    <img src={user4} alt="" />
                </div>
                <div className="content text-center">
                    <h5 className="title">Compliance Manager</h5>
                    <span>Lending Partner</span>
                </div>
            </div>
            <div className="item">
                <div className="thumb">
                    <img src={user5} alt="" />
                </div>
                <div className="content text-center">
                    <h5 className="title">Technology Head</h5>
                    <span>Device Financing Firm</span>
                </div>
            </div>
            <div className="item">
                <div className="thumb">
                    <img src={user6} alt="" />
                </div>
                <div className="content text-center">
                    <h5 className="title">Business Analyst</h5>
                    <span>EMI Operations</span>
                </div>
            </div>
        </Slider>
    </div>
</div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default TestimonialHomeEight;
