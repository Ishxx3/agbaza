import { useEffect } from "react";

interface PropsDetailByScreen {
  screen_size: string | number;
  zoom?: number;
  src?: string;
}

interface ScreenProps {
  mobile_s: PropsDetailByScreen;
  mobile_m: PropsDetailByScreen;
  mobile_l: PropsDetailByScreen;
  tablet: PropsDetailByScreen;
  laptop: PropsDetailByScreen;
  laptop_l: PropsDetailByScreen;
  desktop: PropsDetailByScreen;
  k_screen: PropsDetailByScreen;
}

interface BackgroundOptions {
  screen_props?: Partial<ScreenProps>;
  style?: React.CSSProperties;
}

const formatWidth = (value: string | number): string =>
  typeof value === "number" ? `${value}px` : value;

const getScreenConfig = (screenProps?: Partial<ScreenProps>) => {
  const w = window.innerWidth;
  
  const defaultConfig: PropsDetailByScreen = {
    screen_size: "100%",
    zoom: 1,
    src: undefined
  };

  if (w <= 320) return { ...defaultConfig, ...screenProps?.mobile_s };
  if (w <= 375) return { ...defaultConfig, ...screenProps?.mobile_m };
  if (w <= 425) return { ...defaultConfig, ...screenProps?.mobile_l };
  if (w <= 768) return { ...defaultConfig, ...screenProps?.tablet };
  if (w <= 1024) return { ...defaultConfig, ...screenProps?.laptop };
  if (w <= 1440) return { ...defaultConfig, ...screenProps?.laptop_l };
  if (w <= 1920) return { ...defaultConfig, ...screenProps?.desktop };
  if (w <= 2560) return { ...defaultConfig, ...screenProps?.k_screen };
  
  return defaultConfig;
};

export const useCenteredBackgroundImage = <T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  fallbackSrc: string,
  options?: BackgroundOptions
) => {
  useEffect(() => {
    const applyBackground = () => {
      const element = ref.current;
      if (!element) return;

      const config = getScreenConfig(options?.screen_props);
      const currentSrc = config.src || fallbackSrc;
      const baseWidth = formatWidth(config.screen_size);
      const zoom = config.zoom || 1;

      let backgroundSize = baseWidth;

      if (typeof baseWidth === "string" && baseWidth.endsWith("%")) {
        const percent = parseFloat(baseWidth);
        backgroundSize = `${percent * zoom}%`;
      } else if (typeof baseWidth === "string" && baseWidth.endsWith("px")) {
        const px = parseFloat(baseWidth);
        backgroundSize = `${px * zoom}px`;
      }

      Object.assign(element.style, {
        backgroundImage: `url(${currentSrc})`,
        backgroundSize,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        ...options?.style,
      });
    };

    applyBackground();
    window.addEventListener("resize", applyBackground);
    return () => window.removeEventListener("resize", applyBackground);
  }, [ref, fallbackSrc, options]);
};