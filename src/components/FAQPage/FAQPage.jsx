import React, { useState } from "react";
import useToggle from "../../Hooks/useToggle.js";
import Drawer from "../Mobile/Drawer.jsx";
import HomeOneHeader from "../HomeOne/HomeOneHeader.jsx";
import FooterHomeOne from "../HomeOne/FooterHomeOne.jsx";
import BackToTop from "../BackToTop.jsx";
import FaqHomeOne from "../HomeOne/FaqHomeOne.jsx" 





export default function FAQPage() {
  const [drawer, drawerAction] = useToggle(false);

  return (
    <>
      <Drawer drawer={drawer} action={drawerAction.toggle} />
      <HomeOneHeader action={drawerAction.toggle} />
<FaqHomeOne />
    

      <FooterHomeOne />
      <BackToTop />
    </>
  );
}
