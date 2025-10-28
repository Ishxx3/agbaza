import React, { useEffect, useState } from "react";
import H3Title from "../text/H3Title";
import ClassNames from "classnames";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const ValidationBtn: React.FC<ButtonProps> = ({ children, className, onClick, ...props }) => {
  const [size, setSize] = useState({ width: 150, height: 50 });
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      const screenWidth = window.innerWidth;
      const WidthMobileM = 120;
      const ScreenWidthMobileM = 320;
      const WidthKscreen = 233;
      const ScreenWidthKscreen = 2560;

      const a = (WidthKscreen - WidthMobileM) / (ScreenWidthKscreen - ScreenWidthMobileM);
      const b = WidthMobileM - a * ScreenWidthMobileM;

      const width = a * screenWidth + b;
      const height = 0.33 * width;
      setSize({ width, height });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsPressed(false);
    if (onClick) onClick(e); // Déclenche l'action au relâchement
  };
  const handleMouseLeave = () => setIsPressed(false);

  return (
    <button
      style={{
        width: `${size.width}px`,
        height: `${size.height}px`,
        transform: isPressed ? "scale(0.95)" : "scale(1)",
        transition: "transform 0.1s ease-in-out",
        backgroundImage: `
          linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(0, 0, 0, 0.5)),
          url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='8' stitchTiles='stitch'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.9'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noiseFilter)' opacity='0.3'/%3E%3C/svg%3E")
        `
      }}
      className={ClassNames(
        `mt-6 rounded-xl
        text-center text-opacity-80 
        font-ubuntu text-nowrap font-bold px-10 py-2 flex flex-row 
        justify-center items-center bg-secondary text-secondary-light 
        laptop:rounded-3xl tablet:rounded-2xl shadow-custom transition-colors 
        duration-200 hover:bg-black hover:text-white hover:shadow-custom-lg`,
        className
      )}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <H3Title>{children}</H3Title>
    </button>
  );
};

export default ValidationBtn;








































 // <button
    //   style={{ width: `${size.width}px`, height: `${size.height}px` }}
    //   className={ClassNames(
    //     `mt-6 rounded-xl
    //       text-center text-opacity-80 
    //     font-ubuntu text-nowrap font-bold px-10 py-2 flex flex-row 
    //     justify-center items-center bg-secondary text-secondary-light 
    //     laptop:rounded-3xl tablet:rounded-2xl shadow-custom transition-colors 
    //     duration-200 hover:bg-black hover:text-white hover:shadow-custom-lg`,
    //     className
    //   )}
    //   {...props}
    // >

    //     <H3Title>{children}</H3Title>
    // </button>






    //     <button
    //   style={{
    //     width: `${size.width}px`,
    //     height: `${size.height}px`,
    //     backgroundImage: `
    //       linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(0, 0, 0, 0.5)),
    //       url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='8' stitchTiles='stitch'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.9'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noiseFilter)' opacity='0.3'/%3E%3C/svg%3E")`
    //   }}
    //   className={ClassNames(
    //     `mt-6 rounded-xl
    //       text-center text-opacity-80 
    //     font-ubuntu text-nowrap font-bold px-10 py-2 flex flex-row 
    //     justify-center items-center bg-secondary text-secondary-light 
    //     laptop:rounded-3xl tablet:rounded-2xl shadow-custom transition-colors 
    //     duration-200 hover:bg-black hover:text-white hover:shadow-custom-lg`,
    //     className
    //   )}
    //   {...props}
    // >
    //   <H3Title>{children}</H3Title>
    // </button>

