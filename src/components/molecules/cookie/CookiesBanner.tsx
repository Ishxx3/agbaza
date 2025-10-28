import React, { useState, useEffect } from "react";
import PContent from "../../atoms/text/PContent";
import H3Title from "../../atoms/text/H3Title";

const COOKIE_CONSENT_KEY = "cookieConsent";

const CookiesBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleConsent = (consent: boolean) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, consent ? "accepted" : "rejected");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-4 left-4 right-4 bg-neutral-100 shadow-custom p-6 rounded-xl flex flex-col sm:flex-row items-center justify-between border border-neutral-200 z-50"
      style={{
        borderImage: 'repeating-linear-gradient(to right, rgba(51, 51, 51, 0.3) 0, rgba(51, 51, 51, 0.3) 20px, transparent 20px, transparent 40px) 100% 1',
        borderImageSlice: 1,
        borderImageRepeat: 'stretch'
      }}
    >
      <div className="flex-1 mb-4 sm:mb-0 sm:mr-6">
        <PContent className="text-neutral-900 font-medium">
          Nous utilisons des cookies pour améliorer votre expérience. En continuant, vous acceptez notre politique de cookies.
        </PContent>
      </div>
      
      <div className="flex gap-3 w-full sm:w-auto">
        <button
          onClick={() => handleConsent(true)}
          className="flex-1 sm:flex-none bg-primary text-primary-foreground px-6 py-3 rounded-xl font-ubuntu font-bold transition-all duration-500 hover:bg-primary/90 hover:shadow-custom-lg"
        >
          <H3Title className="text-center">Accepter</H3Title>
        </button>
        
        <button
          onClick={() => handleConsent(false)}
          className="flex-1 sm:flex-none bg-secondary text-secondary-foreground px-6 py-3 rounded-xl font-ubuntu font-bold transition-all duration-500 hover:bg-secondary/80 hover:shadow-custom-lg"
        >
          <H3Title className="text-center">Refuser</H3Title>
        </button>
      </div>
    </div>
  );
};

export default CookiesBanner;
