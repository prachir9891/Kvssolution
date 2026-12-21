import React from 'react'; // Importing React library for building UI components
import useToggle from '../../Hooks/useToggle.js'; // Importing custom hook for managing toggle state
import BackToTop from '../BackToTop.jsx'; // Importing BackToTop component for scroll-to-top functionality
import SignupHomeEight from '../HomeEight/SignupHomeEight.jsx'; // Importing SignupHomeEight component for signup section
import FooterHomeOne from '../HomeOne/FooterHomeOne.jsx'; // Importing FooterHomeOne component for footer
import SponserHomeTwo from '../HomeTwo/SponserHomeTwo.jsx'; // Importing SponserHomeTwo component for sponsors section (X)
import Drawer from '../Mobile/Drawer.jsx'; // Importing Drawer component for mobile navigation
import HeaderAbout from './HeaderAbout.jsx'; // Importing HeaderAbout component for about page header (X)
import HeroAbout from './HeroAbout.jsx'; // Importing HeroAbout component for hero section (X)
import ServicesAbout from './ServicesAbout.jsx'; // Importing ServicesAbout component for services section (X)
import TeamAbout from './TeamAbout.jsx'; // Importing TeamAbout component for team section(X)

function AboutUs() {
    const [drawer, drawerAction] = useToggle(false);

    return (   
        <>
            <Drawer drawer={drawer} action={drawerAction.toggle} />
            <HeaderAbout drawer={drawer} action={drawerAction.toggle} />
           {/*<HeroAbout />*/}
           {/* <ServicesAbout />*/}
           {/* <TeamAbout />*/}
            {/*<SponserHomeTwo />*/}
            {/*<SignupHomeEight />*/}
            <FooterHomeOne className="appie-footer-about-area" />
            <BackToTop />
        </>
    );
}

export default AboutUs;
