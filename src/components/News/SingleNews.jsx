
import React from 'react';
import useToggle from '../../Hooks/useToggle.js';
import BackToTop from '../BackToTop.jsx';
import FooterHomeOne from '../HomeOne/FooterHomeOne.jsx';
import Drawer from '../Mobile/Drawer.jsx';
import Blog1 from './Blog1.jsx';
import Blog2 from './Blog2.jsx';
import Blog3 from './Blog3.jsx';
import Blog4 from './Blog4.jsx';
import Blog5 from './Blog5.jsx';
import Blog6 from './Blog6.jsx';
import Blog7 from './Blog7.jsx';
import Blog8 from './Blog8.jsx';
import Blog1HomePage from "./Bloghomepage1.jsx";
import Blog2HomePage from "./Bloghomepage2.jsx";
import Blog3HomePage from "./Bloghomepage3.jsx";
import Blog4HomePage from "./Blog4homepage.jsx";
import BlogSideBar from './BlogSideBar.jsx';
import HeaderNews from './HeaderNews.jsx';
import HeroNews from './HeroNews.jsx';
import { useLocation } from 'react-router-dom';
import { Reveal3D } from '../Motion3D/index.js';

  
function SingleNews() {
  /* ===== BLOG COMPONENT MAP ===== */
  const BLOG_COMPONENTS = {
    "/blogs/securing-emi-transactions": Blog1,
    "/blogs/retailers-benefit-emi-locking": Blog2,
    "/blogs/implementing-emi-locking-mechanisms": Blog3,
  "/blogs/emi-locking-guide": Blog4,
  "/blogs/best-practices-emi-locking": Blog5,
  "/blogs/advanced-emi-locking-features": Blog6,
  "/blogs/emi-locking-payment-security": Blog7,
  "/blogs/integrating-emi-locking-keys": Blog8,
  "/blogs/how-emi-locking-protects-financed-devices": Blog1HomePage,
  "/blogs/inside-safe-emi-locker-smart-device-locking-explained": Blog2HomePage,
  "/blogs/the-technology-behind-emi-based-device-control": Blog3HomePage,
  "/blogs/common-myths-about-emi-locking-systems": Blog4HomePage,       
  };

  /* ===== BLOG TITLE MAP ===== */
 const BLOG_TITLES = {
  "/blogs/securing-emi-transactions":
    "Securing EMI Transactions with Locking Keys for Distributors",

  "/blogs/retailers-benefit-emi-locking":
    "How Retailers Benefit from EMI Locking Systems",

  "/blogs/implementing-emi-locking-mechanisms":
    "Implementing EMI Locking Mechanisms Effectively",

  "/blogs/emi-locking-guide":
    "Complete Guide to EMI Locking Solutions",

  "/blogs/best-practices-emi-locking":
    "Best Practices for EMI Locking Implementation",

  "/blogs/advanced-emi-locking-features":
    "Advanced EMI Locking Features You Should Know",

  "/blogs/emi-locking-payment-security":
    "Enhancing Payment Security with EMI Locking",

  "/blogs/integrating-emi-locking-keys":
    "Integrating EMI Locking Keys into Financing Systems",

  "/blogs/how-emi-locking-protects-financed-devices":
    "How EMI Locking Protects Financed Devices",
    "/blogs/inside-safe-emi-locker-smart-device-locking-explained":
    "Inside Safe EMI Locker: Smart Device Locking Explained",
    "/blogs/the-technology-behind-emi-based-device-control":
    "The Technology Behind EMI-Based Device Control",
    "/blogs/common-myths-about-emi-locking-systems":
    "Common Myths About EMI Locking Systems",
};


  const [drawer, drawerAction] = useToggle(false);
  const location = useLocation();

  const currentTitle =
    BLOG_TITLES[location.pathname] || "Blog";

  const ActiveBlog =
    BLOG_COMPONENTS[location.pathname] || Blog1;
  return (
    <>
      <Drawer drawer={drawer} action={drawerAction.toggle} />
      <HeaderNews action={drawerAction.toggle} />

    <HeroNews
  title={currentTitle}
  /*breadcrumb={[
    { link: '/', title: 'Home' },
    { link: '/blogs', title: 'Blogs' },
    { link: location.pathname, title: currentTitle },
  ]}*/
/>

      <section className="blogpage-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-7">
              <Reveal3D>
                <ActiveBlog />
              </Reveal3D>
            </div>
            <div className="col-lg-4 col-md-5">
              <BlogSideBar />
            </div>
          </div>
        </div>
      </section>

      <FooterHomeOne />
      <BackToTop />
    </>
  );
}

export default SingleNews;
