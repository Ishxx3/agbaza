import React, { useState, useEffect, useRef } from 'react';
// import clsx from "clsx";
import classNames from 'classnames';
import { gsap } from "gsap";

export interface ScreenSizeProps {
  mobile_s: string | number;
  mobile_m: string | number;
  mobile_l: string | number;
  tablet: string | number;
  laptop: string | number;
  laptop_l: string | number;
  desktop: string | number;
  k_screen: string | number;
}

export type AnimationType = 'slide' | 'fade' | 'zoom' | 'blur';

export interface ImageSliderOptions {
  interval?: number; // en ms pour le slideshow, ex: 3000
  transitionDuration?: number; // durée de transition en secondes
  autoplay?: boolean; // lecture automatique ou non
  animation?: AnimationType; // Type d'animation
}

export interface ImageProps {
  src: string | string[]; // URL unique ou tableau d'URLs
  alt: string; // Texte alternatif
  screen_size?: ScreenSizeProps;
  className?: string; // Classes CSS additionnelles
  containerStyle?: React.CSSProperties; // Styles en ligne pour le conteneur parent
  sliderOptions?: ImageSliderOptions; // Options pour le slider
}

const Image: React.FC<ImageProps> = (props) => {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const [width, setWidth] = useState<string | number>(props.screen_size?.mobile_s || '100%');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Convertir src en tableau pour uniformiser le traitement
  const srcArray = Array.isArray(props.src) ? props.src : [props.src];
  const isSlider = srcArray.length > 1;

  // Options par défaut pour le slider
  const sliderOptions = {
    interval: 5000,
    transitionDuration: 0.8,
    autoplay: true,
    animation: 'slide' as AnimationType,
    ...props.sliderOptions
  };

  // Fonction utilitaire pour convertir un nombre en chaîne avec "px"
  const formatWidth = (value: string | number): string =>
    typeof value === "number" ? `${value}px` : value;

  // Chargement des dimensions de l'image pour calculer le ratio
  useEffect(() => {
    const img = new window.Image();
    img.src = srcArray[0]; // Utilise la première image pour calculer le ratio
    img.onload = () => {
      const ratio = img.naturalWidth / img.naturalHeight;
      setAspectRatio(ratio);
    };
  }, [srcArray[0]]);

  // Mise à jour de la largeur en fonction de la taille de l'écran
  useEffect(() => {
    const updateWidth = () => {
      let newWidth: string = '100%';

      if (window.innerWidth <= 320) {
        newWidth = formatWidth(props.screen_size?.mobile_s ?? '100%');
      } else if (window.innerWidth <= 375) {
        newWidth = formatWidth(props.screen_size?.mobile_m ?? '100%');
      } else if (window.innerWidth <= 425) {
        newWidth = formatWidth(props.screen_size?.mobile_l ?? '100%');
      } else if (window.innerWidth <= 768) {
        newWidth = formatWidth(props.screen_size?.tablet ?? '100%');
      } else if (window.innerWidth <= 1024) {
        newWidth = formatWidth(props.screen_size?.laptop ?? '100%');
      } else if (window.innerWidth <= 1440) {
        newWidth = formatWidth(props.screen_size?.laptop_l ?? '100%');
      } else if (window.innerWidth <= 1920) {
        newWidth = formatWidth(props.screen_size?.desktop ?? '100%');
      } else if (window.innerWidth <= 2560) {
        newWidth = formatWidth(props.screen_size?.k_screen ?? '100%');
      }

      setWidth(newWidth);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [props.screen_size]);

  // Animation de transition entre les images
  const animateToNext = (nextIndex: number) => {
    const currentImg = imageRefs.current[currentIndex];
    const nextImg = imageRefs.current[nextIndex];

    if (!currentImg || !nextImg || !containerRef.current) return;

    // Nettoyer l'ancienne timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Créer une nouvelle timeline
    timelineRef.current = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(nextIndex);
      }
    });

    const duration = sliderOptions.transitionDuration;

    switch (sliderOptions.animation) {
      case 'fade':
        // Animation fade: crossfade entre les images
        gsap.set(nextImg, { 
          opacity: 0,
          zIndex: 2,
          visibility: "visible",
          x: "0%",
          scale: 1,
          filter: "blur(0px)"
        });

        gsap.set(currentImg, { 
          opacity: 1,
          zIndex: 1,
          visibility: "visible",
          x: "0%"
        });

        timelineRef.current
          .to(currentImg, {
            opacity: 0,
            duration: duration,
            ease: "power2.inOut"
          })
          .to(nextImg, {
            opacity: 1,
            duration: duration,
            ease: "power2.inOut"
          }, 0)
          .set(currentImg, { 
            opacity: 0,
            zIndex: 0,
            visibility: "hidden"
          })
          .set(nextImg, { 
            opacity: 1,
            zIndex: 1,
            visibility: "visible"
          });
        break;

      case 'zoom':
        // Animation zoom: zoom in de la nouvelle image
        gsap.set(nextImg, { 
          opacity: 0,
          scale: 1.2,
          zIndex: 2,
          visibility: "visible",
          x: "0%",
          filter: "blur(0px)"
        });

        gsap.set(currentImg, { 
          opacity: 1,
          scale: 1,
          zIndex: 1,
          visibility: "visible",
          x: "0%"
        });

        timelineRef.current
          .to(currentImg, {
            opacity: 0,
            scale: 0.9,
            duration: duration,
            ease: "power2.inOut"
          })
          .to(nextImg, {
            opacity: 1,
            scale: 1,
            duration: duration,
            ease: "power2.inOut"
          }, 0)
          .set(currentImg, { 
            opacity: 0,
            scale: 1,
            zIndex: 0,
            visibility: "hidden"
          })
          .set(nextImg, { 
            opacity: 1,
            scale: 1,
            zIndex: 1,
            visibility: "visible"
          });
        break;

      case 'blur':
        // Animation blur: transition avec effet de flou
        gsap.set(nextImg, { 
          opacity: 0,
          filter: "blur(20px)",
          zIndex: 2,
          visibility: "visible",
          x: "0%",
          scale: 1
        });

        gsap.set(currentImg, { 
          opacity: 1,
          filter: "blur(0px)",
          zIndex: 1,
          visibility: "visible",
          x: "0%"
        });

        timelineRef.current
          .to(currentImg, {
            opacity: 0,
            filter: "blur(20px)",
            duration: duration,
            ease: "power2.inOut"
          })
          .to(nextImg, {
            opacity: 1,
            filter: "blur(0px)",
            duration: duration,
            ease: "power2.inOut"
          }, 0)
          .set(currentImg, { 
            opacity: 0,
            filter: "blur(0px)",
            zIndex: 0,
            visibility: "hidden"
          })
          .set(nextImg, { 
            opacity: 1,
            filter: "blur(0px)",
            zIndex: 1,
            visibility: "visible"
          });
        break;

      case 'slide':
      default:
        // Animation slide: glissement horizontal
        gsap.set(nextImg, { 
          x: "100%", 
          opacity: 1,
          zIndex: 2,
          visibility: "visible",
          scale: 1,
          filter: "blur(0px)"
        });

        gsap.set(currentImg, { 
          x: "0%", 
          opacity: 1,
          zIndex: 1,
          visibility: "visible"
        });

        timelineRef.current
          .to(currentImg, {
            x: "-100%",
            duration: duration,
            ease: "power2.inOut"
          })
          .to(nextImg, {
            x: "0%",
            duration: duration,
            ease: "power2.inOut"
          }, 0)
          .set(currentImg, { 
            x: "0%", 
            opacity: 0,
            zIndex: 0,
            visibility: "hidden"
          })
          .set(nextImg, { 
            x: "0%", 
            opacity: 1,
            zIndex: 1,
            visibility: "visible"
          });
        break;
    }
  };

  // Gestion de l'autoplay
  useEffect(() => {
    if (!isSlider || !sliderOptions.autoplay) return;

    intervalRef.current = setInterval(() => {
      const nextIndex = (currentIndex + 1) % srcArray.length;
      animateToNext(nextIndex);
    }, sliderOptions.interval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [currentIndex, isSlider, sliderOptions.autoplay, sliderOptions.interval, srcArray.length]);

  // Nettoyage lors du démontage
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, []);

  // Si le ratio n'est pas encore calculé, on affiche un placeholder
  if (aspectRatio === null) {
    return <div style={{ width: formatWidth(width) }} />;
  }

  // Rendu pour une image unique
  if (!isSlider) {
    return (
      <div
        style={{
          width: formatWidth(width),
          height: `calc(${formatWidth(width)} / ${aspectRatio})`,
          position: "relative",
          overflow: "hidden",
          ...props.containerStyle,
        }}
        className="overflow-hidden"
      >
        <img
          src={srcArray[0]}
          alt={props.alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          className={classNames("w-full h-auto", props.className)}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
      </div>
    );
  }

  // Rendu pour le slider
  return (
    <div
      ref={containerRef}
      style={{
        width: formatWidth(width),
        height: `calc(${formatWidth(width)} / ${aspectRatio})`,
        position: "relative",
        overflow: "hidden",
        ...props.containerStyle,
      }}
      className="overflow-hidden"
    >
      {srcArray.map((src, index) => (
        <img
          key={`${src}-${index}`}
          ref={(el) => { imageRefs.current[index] = el; }}
          src={src}
          alt={`${props.alt} ${index + 1}`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            position: "absolute",
            top: 0,
            left: 0,
            opacity: index === currentIndex ? 1 : 0,
            visibility: index === currentIndex ? "visible" : "hidden",
            zIndex: index === currentIndex ? 1 : 0,
          }}
          className={classNames("w-full h-auto", props.className)}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
      ))}
      
      {/* Indicateurs optionnels */}
      {srcArray.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "8px",
            zIndex: 10,
          }}
        >
          {srcArray.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (index !== currentIndex) {
                  if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                  }
                  animateToNext(index);
                }
              }}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: index === currentIndex ? "#ffffff" : "rgba(255, 255, 255, 0.5)",
                cursor: "pointer",
                transition: "background-color 0.3s ease",
              }}
              aria-label={`Aller à l'image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Image;
