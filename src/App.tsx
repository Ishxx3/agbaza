
import React, { useState, useEffect } from "react";
import './styles/index.css';
import { ToastProviderHotSonner } from "./components/ui/toastHotSonner";
import { Routes, Route, useLocation } from 'react-router-dom';
import { generateRoutes } from "./routes/routes";
import { AnimatePresence } from 'framer-motion';
import Transition from './components/atoms/animations/Transition';
import CookiesBanner from "./components/molecules/cookie/CookiesBanner"

const App: React.FC = () => {
  const location = useLocation();
  const [transitioning, setTransitioning] = useState(true);

  useEffect(() => {
    try {
      setTransitioning(true);
    } catch (error) {
      console.error("Erreur lors du changement de page :", error);
    }

    // setTransitioning(true);


    const timeout = setTimeout(() => setTransitioning(false), 2000); // doit correspondre à la durée dans Transition
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return (
    <>
      <ToastProviderHotSonner />
      {transitioning && <Transition />}
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {generateRoutes().map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={
                <>
                  <CookiesBanner />
                  {route.element}
                </>
              }
            />
          ))}
        </Routes>
      </AnimatePresence>
    </>
  );
};

export default App;
