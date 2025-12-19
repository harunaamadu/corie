import { HTMLAttributes, ReactNode } from 'react';

export interface HeroSlide {
  title: string;
  subtitle: string;
  image: string;
}

export interface HeroProps extends HTMLAttributes<HTMLElement> {
  slides: HeroSlide[];
  autoplay?: boolean;
  autoplayInterval?: number;
  showIndicators?: boolean;
  showArrows?: boolean;
  children?: ReactNode;
}