const prefetched = new Set();

const loaders = {
  "/": () => import("../components/HomeSix/index.jsx"),
  "/home": () => import("../components/HomeSix/index.jsx"),
  "/home-two": () => import("../components/HomeTwo/index.jsx"),
  "/home-three": () => import("../components/HomeThree/index.jsx"),
  "/home-four": () => import("../components/HomeFour/index.jsx"),
  "/home-five": () => import("../components/HomeFive/index.jsx"),
  "/home-seven": () => import("../components/HomeSeven/index.jsx"),
  "/home-eight": () => import("../components/HomeEight/index.jsx"),
  "/home-dark": () => import("../components/HomeDark/index.jsx"),
  "/home-rtl": () => import("../components/HomeRtl/index.jsx"),
  "/about-us": () => import("../components/AboutUs/AboutUsTwo.jsx"),
  "/for-distributors": () => import("../components/AboutUsCopy/AboutUsTwo.jsx"),
  "/for-retailers": () => import("../components/AboutUsCopy2/AboutUsTwo.jsx"),
  "/faq": () => import("../components/FAQPage/FAQPage.jsx"),
  "/blogs": () => import("../components/News/index.jsx"),
  "/contact": () => import("../components/Contact/index.jsx"),
  "/service": () => import("../components/Service/index.jsx"),
  "/shops": () => import("../components/Shops/index.jsx"),
  "/shops/shop-details": () => import("../components/Shops/Details.jsx"),
  "/error": () => import("../components/Error/index.jsx"),
};

const singleNewsLoader = () => import("../components/News/SingleNews.jsx");

export function prefetchRoute(path) {
  if (!path || typeof path !== "string") return;
  const clean = path.split("?")[0].split("#")[0];
  if (prefetched.has(clean)) return;

  const loader =
    loaders[clean] ||
    (clean.startsWith("/blogs/") ? singleNewsLoader : null);

  if (loader) {
    prefetched.add(clean);
    loader().catch(() => {
      prefetched.delete(clean);
    });
  }
}
