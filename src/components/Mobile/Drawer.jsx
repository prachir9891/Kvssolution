import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/images/kvs2.png';
import { useMotion3D } from '../Motion3D/MotionProvider.jsx';
import { prefetchRoute } from '../../lib/routePrefetch.js';
 
function Drawer({ drawer, action, lang }) {
  const [itemSize, setSize] = useState('0px');
  const [item, setItem] = useState('');
  const location = useLocation();
  const { lockScroll, unlockScroll } = useMotion3D();

  useEffect(() => {
    if (drawer) {
      lockScroll();
      return () => unlockScroll();
    }
    return undefined;
  }, [drawer, lockScroll, unlockScroll]);

  useEffect(() => {
    if (drawer && action) {
      action();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const handler = (e, value) => {
    const getItems = document.querySelectorAll(`#${value} li`).length;
    if (getItems > 0) {
      setSize(item === value ? '0px' : `${43 * getItems}px`);
      setItem(item === value ? '' : value);
    }
  };

  const isActive = (target) => {
    if (target === '/home') return location.pathname === '/' || location.pathname === '/home';
    if (target === '/blogs') return location.pathname === '/blogs' || location.pathname.startsWith('/blogs/');
    return location.pathname === target;
  };

  const prefetchHandlers = (to) => ({
    onMouseEnter: () => prefetchRoute(to),
    onFocus: () => prefetchRoute(to),
    onTouchStart: () => prefetchRoute(to),
  });

  return (
    <>
      <div
        onClick={(e) => action(e)}
        className={`off_canvars_overlay ${drawer ? 'active' : ''}`}
      ></div>

      <div className="offcanvas_menu">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className={`offcanvas_menu_wrapper ${drawer ? 'active' : ''}`}>
                
                <div className="canvas_close">
                  <a href="#" aria-label="Close navigation menu" onClick={(e) => { e.preventDefault(); action(e); }}>
                    <i className="fa fa-times"></i>
                  </a>
                </div>

                <div className="offcanvas-brand text-center mb-40">
                  <img src={logo} alt="logo" />
                </div>

                <div id="menu" className="text-left">
                  <ul className="offcanvas_main_menu">

                    {/* HOME */}
                    <li>
                      <Link className={isActive('/home') ? 'is-active' : ''} to="/home" {...prefetchHandlers('/home')}>{lang ? 'أنا' : 'Home'}</Link>
                    </li>

                    {/* ABOUT */}
                    <li>
                      <Link className={isActive('/about-us') ? 'is-active' : ''} to="/about-us" {...prefetchHandlers('/about-us')}>{lang ? 'عن' : 'About Us'}</Link>
                    </li>

                    {/* FOR DISTRIBUTOR */}
                    <li>
                      <Link className={isActive('/for-distributors') ? 'is-active' : ''} to="/for-distributors" {...prefetchHandlers('/for-distributors')}>
                        {lang ? 'للموزعين' : 'For Distributors'}
                      </Link>
                    </li>

                    {/* FOR RETAILERS */}
                    <li>
                      <Link className={isActive('/for-retailers') ? 'is-active' : ''} to="/for-retailers" {...prefetchHandlers('/for-retailers')}>
                        {lang ? 'لتجار التجزئة' : 'For Retailers'}
                      </Link>
                    </li>

                    {/* FAQ (JUST AFTER RETAILERS) */}
                    <li>
                      <Link className={isActive('/faq') ? 'is-active' : ''} to="/faq" {...prefetchHandlers('/faq')}>
                        {lang ? 'الأسئلة الشائعة' : 'FAQ'}
                      </Link>
                    </li>

                    {/* BLOGS DROPDOWN */}
{/* BLOGS (NO DROPDOWN – SAME AS NAVIGATION) */}
<li>
  <Link className={isActive('/blogs') ? 'is-active' : ''} to="/blogs" {...prefetchHandlers('/blogs')}>
    {lang ? 'أخبار' : 'Blogs'}
  </Link>
</li>



                    {/* CONTACT */}
                    <li>
                      <Link className={isActive('/contact') ? 'is-active' : ''} to="/contact" {...prefetchHandlers('/contact')}>
                        {lang ? 'اتصل' : 'Contact'}
                      </Link>
                    </li>

                  </ul>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Drawer;
