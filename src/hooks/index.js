// src/hooks/index.js
export { default as useMousePosition } from './useMousePosition';
export { useNormalizedMousePosition, useElementMousePosition } from './useMousePosition';

export { default as useScrollPosition } from './useScrollPosition';
export { useScrollPercentage, useScrollTrigger } from './useScrollPosition';

export { default as useWindowSize } from './useWindowSize';
export { useBreakpoint, useOrientation } from './useWindowSize';

export { default as useParallax } from './useParallax';
export { useImageParallax, useTextParallax, useLayeredParallax } from './useParallax';

export { default as useInView } from './useInView';
export { useInViewWithProgress, useOnceInView } from './useInView';

export { useDebounce } from './useDebounce';
export { useLocalStorage } from './useLocalStorage';
export { usePrevious } from './usePrevious';
export { useAnimationFrame } from './useAnimationFrame';
export { useHover } from './useHover';
export { useKeyPress } from './useKeyPress';
export { useMediaQuery } from './useMediaQuery';