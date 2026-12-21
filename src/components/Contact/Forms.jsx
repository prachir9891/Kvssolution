import React from 'react';
import { BorderBeam, Reveal3D, ShimmerCTA, SpotlightCard3D } from '../Motion3D/index.js';

function Forms() {
    return (
        <>
            <section className="contact-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <SpotlightCard3D className="contact--info-area" revealDirection="left" revealDelay={0.05}>
                                <h3>Get in touch</h3>
                                <p>Looking for help? Fill the form and start a new adventure.</p>
                                <div className="single-info">
                                    <h5>Headquaters</h5>
                                    <p>
                                        <i className="fal fa-home"></i>
#417,Dinnur Main Road, <br/>Near Tree Park Metro station and International Tech Park Whitefield, Bangalore                                         <br /> Karnataka -560067
                                    </p>

                                </div>
                                <div className="single-info">
                                    <h5>Phone</h5>
                                    <p>
                                        <i className="fal fa-phone"></i>
                                        +919739694929
                                        <br />
                                        +916361278256
                                    </p>
                                </div>
                                <div className="single-info">
                                    <h5>Support</h5>
                                    <p>
                                        <i className="fal fa-envelope"></i>
                                        kvslocker39@gmail.com
                                        <br />
                                        
                                    </p>
                                </div>
                                <div className="ab-social">
                                    <h5>Follow Us</h5>
                                    <a className="fac" href="#">
                                        <i className="fab fa-facebook-f"></i>
                                    </a>
                                    <a className="twi" href="#">
                                        <i className="fab fa-twitter"></i>
                                    </a>
                                    <a className="you" href="#">
                                        <i className="fab fa-youtube"></i>
                                    </a>
                                    <a className="lin" href="#">
                                        <i className="fab fa-linkedin-in"></i>
                                    </a>
                                </div>
                            </SpotlightCard3D>
                        </div>
                        <div className="col-md-8">
                            <Reveal3D direction="right" delay={0.12} className="contact-form" style={{ position: 'relative', overflow: 'hidden' }}>
                                <BorderBeam active />
                                <h4>Let’s Connect</h4>
                                <p>Integer at lorem eget diam facilisis lacinia ac id massa.</p>
                                <form action="#" method="post" className="row">
                                    <div className="col-md-6">
                                        <input type="text" name="f-name" placeholder="First Name" />
                                    </div>
                                    <div className="col-md-6">
                                        <input type="text" name="l-name" placeholder="Last Name" />
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="number"
                                            name="phone"
                                            placeholder="Phone Number"
                                        />
                                    </div>
                                <div className="col-md-12">
 <select
  name="type"
  defaultValue=""
  style={{
    width: "100%",
    height: "60px",
    padding: "0 45px 0 20px", // right space for arrow
    border: "1px solid #e5e5e5",
    borderRadius: "6px",
    fontSize: "15px",
    color: "#555",
    backgroundColor: "#f7f7f7",
    outline: "none",
    marginBottom: "20px",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    cursor: "pointer",

    /* ▼ Dropdown arrow */
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill='%23999' d='M5.5 7l4.5 5 4.5-5z'/%3E%3C/svg%3E\")",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 18px center",
    backgroundSize: "14px",
  }}
>
  <option value="" disabled>
    Select Type
  </option>
  <option value="Distributor">Distributor</option>
  <option value="Retailer">Retailer</option>
  <option value="Customer">Customer</option>
  <option value="Other">Other</option>
</select>

</div>


                                    <div className="col-md-12">
                                        <input type="text" name="suject" placeholder="Subject" />
                                    </div>
                                    <div className="col-md-12">
                                        <textarea
                                            name="message"
                                            placeholder="How can we help?"
                                        ></textarea>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="condition-check">
                                            <input id="terms-conditions" type="checkbox" />
                                            <label htmlFor="terms-conditions">
                                                I agree to the <a href="#">Terms & Conditions</a>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="col-md-6 text-right">
                                        <ShimmerCTA>
                                            <input type="submit" name="submit" value="Send Message" />
                                        </ShimmerCTA>
                                    </div>
                                </form>
                            </Reveal3D>
                        </div>
                    </div>
                </div>
            </section>

            <Reveal3D className="bisylms-map">
                <iframe
                    title="map"
                    src="https://maps.google.com/maps?width=720&amp;height=600&amp;hl=en&amp;coord=39.966528,-75.158284&amp;q=1%20Grafton%20Street%2C%20Dublin%2C%20Ireland+(My%20Business%20Name)&amp;ie=UTF8&amp;t=p&amp;z=16&amp;iwloc=B&amp;output=embed"
                ></iframe>
            </Reveal3D>
        </>
    );
}

export default Forms;
