// Type declarations for the React Bits FlexCarousel (FlexCarousel.jsx), which is kept
// exactly as supplied by https://reactbits.dev/r/FlexCarousel-JS-CSS.json. Prop names and
// defaults mirror the component's own signature; this file adds types only.
import type { CSSProperties, JSX } from "react";

export interface FlexCarouselItem {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

export type FlexCarouselPreset = "liquid" | "ribbon" | "vortex" | "arch";

export interface FlexCarouselProps {
  items?: FlexCarouselItem[];
  preset?: FlexCarouselPreset;
  intro?: "rise" | "bloom" | "spin" | "deal" | "fade" | "none";
  cardHeight?: number;
  gap?: number;
  radius?: number;
  fit?: "natural" | "portrait" | "square" | "landscape";
  lensWidth?: number;
  lensHeight?: number;
  tilt?: number;
  roundness?: number;
  bend?: number;
  reach?: number;
  curl?: "twist" | "rise" | "fall" | (string & {});
  dispersion?: number;
  liquid?: number;
  followCursor?: boolean;
  squeeze?: number;
  focusOnClick?: boolean;
  autoplay?: boolean;
  interval?: number;
  captions?: boolean;
  captureWheel?: boolean;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  className?: string;
  style?: CSSProperties;
}

declare function FlexCarousel(props: FlexCarouselProps): JSX.Element;
export default FlexCarousel;
