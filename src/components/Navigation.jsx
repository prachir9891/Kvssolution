import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { prefetchRoute } from '../lib/routePrefetch.js';

function Navigation({ lang = false }) {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (target) => {
    if (target === '/home') return path === '/' || path === '/home';
    if (target === '/blogs') return path === '/blogs' || path.startsWith('/blogs/');
    return path === target;
  };

  const prefetchHandlers = (to) => ({
    onMouseEnter: () => prefetchRoute(to),
    onFocus: () => prefetchRoute(to),
  });

  const ActivePill = ({ active }) =>
    active ? (
      <motion.span
        layoutId="kvs-nav-active-pill"
        className="kvs-nav-active-pill"
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        aria-hidden="true"
      />
    ) : null;

  return (
    <>
      {lang ? (  
        /* ================= ARABIC MENU ================= */
<ul className="flex flex-nowrap items-center gap-2">
          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/home" {...prefetchHandlers('/home')} style={{ whiteSpace: 'nowrap' }}>أنا<ActivePill active={isActive('/home')} /></Link>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/about-us" {...prefetchHandlers('/about-us')} style={{ whiteSpace: 'nowrap' }}>عن<ActivePill active={isActive('/about-us')} /></Link>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/for-distributor" {...prefetchHandlers('/for-distributors')} style={{ whiteSpace: 'nowrap' }}>للموزعين<ActivePill active={isActive('/for-distributors')} /></Link>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/for-retailers" {...prefetchHandlers('/for-retailers')} style={{ whiteSpace: 'nowrap' }}>لتجار التجزئة<ActivePill active={isActive('/for-retailers')} /></Link>
          </li>

          {/* ✅ FAQ just after For Retailers */}
          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/faq" {...prefetchHandlers('/faq')} style={{ whiteSpace: 'nowrap' }}>الأسئلة الشائعة<ActivePill active={isActive('/faq')} /></Link>
          </li>

          <li style={{ position: 'relative', whiteSpace: 'nowrap' }}>
            <a href="#" style={{ whiteSpace: 'nowrap' }}>
              أخبار <i className="fal fa-angle-down" />
            </a>
            <ul className="sub-menu" style={{ position: 'absolute', top: '100%', left: '0' }}>
              <li>
                <Link to="/blogs" {...prefetchHandlers('/blogs')} style={{ whiteSpace: 'nowrap' }}>صفحة الأخبار</Link>
              </li>
              <li>
                <Link to="/blogs/single-blog" {...prefetchHandlers('/blogs/single-blog')} style={{ whiteSpace: 'nowrap' }}>أخبار واحدة</Link>
              </li>
            </ul>
          </li>

          <li style={{ whiteSpace: 'nowrap', marginRight: '1rem' }}>
  <Link to="/contact" {...prefetchHandlers('/contact')} style={{ whiteSpace: 'nowrap' }}>اتصل<ActivePill active={isActive('/contact')} /></Link>
</li>

        </ul>
      ) : (
        /* ================= ENGLISH MENU ================= */
<ul className="flex flex-nowrap items-center gap-4">
          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/home" {...prefetchHandlers('/home')} style={{ whiteSpace: 'nowrap' }}>Home<ActivePill active={isActive('/home')} /></Link>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/about-us" {...prefetchHandlers('/about-us')} style={{ whiteSpace: 'nowrap' }}>About Us<ActivePill active={isActive('/about-us')} /></Link>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/for-distributors" {...prefetchHandlers('/for-distributors')} style={{ whiteSpace: 'nowrap' }}>For Distributors<ActivePill active={isActive('/for-distributors')} /></Link>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/for-retailers" {...prefetchHandlers('/for-retailers')} style={{ whiteSpace: 'nowrap' }}>For Retailers<ActivePill active={isActive('/for-retailers')} /></Link>
          </li>

          {/*  FAQ just after For Retailers */}
          <li style={{ whiteSpace: 'nowrap' }}>
            <Link to="/faq" {...prefetchHandlers('/faq')} style={{ whiteSpace: 'nowrap' }}>FAQ<ActivePill active={isActive('/faq')} /></Link>
          </li>

         <li style={{ whiteSpace: 'nowrap' }}>
  <Link to="/blogs" {...prefetchHandlers('/blogs')} style={{ whiteSpace: 'nowrap' }}>
    Blogs<ActivePill active={isActive('/blogs')} />
  </Link>
</li>


         <li style={{ whiteSpace: 'nowrap', marginRight: '1rem' }}>
  <Link to="/contact" {...prefetchHandlers('/contact')} style={{ whiteSpace: 'nowrap' }}>Contact<ActivePill active={isActive('/contact')} /></Link>
</li>

        </ul>
      )}
    </>
  );
}

export default Navigation;
