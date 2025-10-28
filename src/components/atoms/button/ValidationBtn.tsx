
import React, { useEffect, useState } from "react";
import H3Title from "../text/H3Title";
import ClassNames from "classnames";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const ValidationBtn: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  const [size, setSize] = useState({ width: 150, height: 50 });

  useEffect(() => {
    const updateSize = () => {
      const screenWidth = window.innerWidth;
      const WidthMobileM = 120;
      const ScreenWidthMobileM = 320;

      const WidthKscreen = 233;
      const ScreenWidthKscreen = 2560;

      const a = (WidthKscreen -WidthMobileM ) / (ScreenWidthKscreen - ScreenWidthMobileM)

      const b = WidthMobileM - (a * ScreenWidthMobileM)

      const width = a * screenWidth + b
      // const width = 0.1027 * screenWidth + 86.1;
      const height = 0.33 * width;
      setSize({ width, height });
    };

    updateSize(); // Initialisation
    window.addEventListener("resize", updateSize); // Mise à jour au resize

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <button
      style={{ width: `${size.width}px`, height: `${size.height}px` }}
      className={ClassNames(
        `mt-6 rounded-xl
        font-ubuntu text-nowrap font-bold px-10 py-2 
        bg-primary-light text-secondary text-opacity-70 laptop:rounded-3xl shadow-custom 
        transition-all duration-500 hover:bg-primary-light-accent 
        hover:text-opacity-100 hover:shadow-custom-lg relative overflow-hidden
        flex justify-center items-center`, // Flexbox pour centrer le texte
        className
      )}
      {...props}
    >
      {/* Animations de glissement */}
      <span className="absolute inset-0 bg-primary-light-accent transform -translate-x-full transition-transform duration-500 group-hover:translate-x-0"></span>
      <span className="absolute inset-0 bg-primary-light-accent transform translate-y-full transition-transform duration-500 group-hover:translate-y-0"></span>

      {/* Texte animé */}
      <span className="relative z-10">
        <H3Title className="text-center text-secondary">{children}</H3Title>
      </span>
    </button>
  );
};

export default ValidationBtn;
