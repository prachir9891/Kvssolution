import Router from "./Router.jsx";
import { useEffect, useState } from "react";
import Loader from "./components/Helper/Loader.jsx";
import { MotionProvider } from "./components/Motion3D/MotionProvider.jsx";

function App() {
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) {
      setLoading(false);
      return undefined;
    }

    const rafId = requestAnimationFrame(() => {
      setOpening(true);
    });

    const doneTimer = setTimeout(() => {
      setLoading(false);
    }, 320);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <MotionProvider>
      {loading && (
        <div
          className={`kvs-vault-loader ${opening ? "is-opening" : ""}`}
          aria-hidden="true"
        >
          <Loader />
        </div>
      )}
      <div className="appie-visible active">
        <Router />
      </div>
    </MotionProvider>
  );
}

export default App;
