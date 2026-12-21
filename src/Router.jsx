import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeSix from "./components/HomeSix/index.jsx";
import Layout from "./components/Helper/Layout.jsx";

const HomeTwo = lazy(() => import("./components/HomeTwo/index.jsx"));
const HomeThree = lazy(() => import("./components/HomeThree/index.jsx"));
const HomeFour = lazy(() => import("./components/HomeFour/index.jsx"));
const HomeFive = lazy(() => import("./components/HomeFive/index.jsx"));
const HomeSeven = lazy(() => import("./components/HomeSeven/index.jsx"));
const HomeEight = lazy(() => import("./components/HomeEight/index.jsx"));
const HomeDark = lazy(() => import("./components/HomeDark/index.jsx"));
const HomeRtl = lazy(() => import("./components/HomeRtl/index.jsx"));
const News = lazy(() => import("./components/News/index.jsx"));
const SingleNews = lazy(() => import("./components/News/SingleNews.jsx"));
const Service = lazy(() => import("./components/Service/index.jsx"));
const AboutUs = lazy(() => import("./components/AboutUs/AboutUsTwo.jsx"));
const AboutUsTwo = lazy(() => import("./components/AboutUs/AboutUsTwo.jsx"));
const AboutUsCopy = lazy(() => import("./components/AboutUsCopy/AboutUsTwo.jsx"));
const AboutUsCopy2 = lazy(() => import("./components/AboutUsCopy2/AboutUsTwo.jsx"));
const Contact = lazy(() => import("./components/Contact/index.jsx"));
const Error = lazy(() => import("./components/Error/index.jsx"));
const Shops = lazy(() => import("./components/Shops/index.jsx"));
const ShopDetails = lazy(() => import("./components/Shops/Details.jsx"));
const FAQPage = lazy(() => import("./components/FAQPage/FAQPage.jsx"));

const RouteFallback = () => (
  <div
    style={{
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#0b1636",
    }}
    aria-busy="true"
  >
    <div
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        border: "3px solid rgba(70, 223, 240, 0.22)",
        borderTopColor: "#46dff0",
        animation: "kvsSpinCW 0.7s linear infinite",
      }}
    />
  </div>
);

const withSuspense = (Component) => (
  <Suspense fallback={<RouteFallback />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        element: <HomeSix />,
      },
      {
        path: "/home-two",
        element: withSuspense(HomeTwo),
      },
      {
        path: "/home-three",
        element: withSuspense(HomeThree),
      },
      {
        path: "/home-four",
        element: withSuspense(HomeFour),
      },
      {
        path: "/home-five",
        element: withSuspense(HomeFive),
      },
      {
        path: "/home",
        element: <HomeSix />,
      },
      {
        path: "/home-seven",
        element: withSuspense(HomeSeven),
      },
      {
        path: "/home-eight",
        element: withSuspense(HomeEight),
      },
      {
        path: "/home-dark",
        element: withSuspense(HomeDark),
      },
      {
        path: "/home-rtl",
        element: withSuspense(HomeRtl),
      },
      {
        path: "/blogs",
        element: withSuspense(News),
      },
      {
        path: "/blogs/single-blog",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/single-blog",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/securing-emi-transactions",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/retailers-benefit-emi-locking",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/implementing-emi-locking-mechanisms",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/emi-locking-guide",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/best-practices-emi-locking",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/advanced-emi-locking-features",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/emi-locking-payment-security",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/integrating-emi-locking-keys",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/the-technology-behind-emi-based-device-control",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/how-emi-locking-protects-financed-devices",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/inside-safe-emi-locker-smart-device-locking-explained",
        element: withSuspense(SingleNews),
      },
      {
        path: "/blogs/common-myths-about-emi-locking-systems",
        element: withSuspense(SingleNews),
      },
      {
        path: "/service",
        element: withSuspense(Service),
      },
      {
        path: "/about-us",
        element: withSuspense(AboutUs),
      },
      {
        path: "/contact",
        element: withSuspense(Contact),
      },
      {
        path: "/for-distributors",
        element: withSuspense(AboutUsCopy),
      },
      {
        path: "/for-retailers",
        element: withSuspense(AboutUsCopy2),
      },
      {
        path: "/error",
        element: withSuspense(Error),
      },
      {
        path: "/about-us",
        element: withSuspense(AboutUsTwo),
      },
      {
        path: "/shops",
        element: withSuspense(Shops),
      },
      {
        path: "/faq",
        element: withSuspense(FAQPage),
      },
      {
        path: "/shops/shop-details",
        element: withSuspense(ShopDetails),
      },
      {
        path: "*",
        element: withSuspense(Error),
      },
    ],
  },
]);

function Router() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default Router;
