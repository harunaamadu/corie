import { HTMLAttributes, ReactNode } from 'react';

export type ContainerVariant = 
  | 'default'        // General purpose
  | 'notification'   // Top announcement bar
  | 'header'         // Main navigation header
  | 'hero'           // Hero section
  | 'section'        // Content section
  | 'content'        // Main content area
  | 'footer'         // Footer
  | 'fullscreen'     // Full screen sections
  | 'card'           // Card container
  | 'sidebar'        // Sidebar container
  | 'banner';        // Marketing banner

export type ContainerSize = 
  | 'sm'      // 640px
  | 'md'      // 768px
  | 'lg'      // 1024px
  | 'xl'      // 1280px
  | '2xl'     // 1536px
  | 'full'    // 100%
  | 'default'; // Uses variant default

export type ContainerPadding = 
  | boolean 
  | 'sm' 
  | 'lg'
  | 'none';

export type ContainerElement = 
  | 'div' 
  | 'section' 
  | 'article' 
  | 'main' 
  | 'header' 
  | 'footer' 
  | 'nav' 
  | 'aside';

export type BackgroundColor = 
  | 'light' 
  | 'dark' 
  | 'white' 
  | 'primary' 
  | 'secondary' 
  | 'transparent';

export type TextColor = 
  | 'light' 
  | 'dark' 
  | 'default';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  
  /** Predefined variant for common use cases */
  variant?: ContainerVariant;
  
  /** Container size preset */
  size?: ContainerSize;
  
  /** Custom max-width in pixels */
  maxWidth?: number;
  
  /** Padding options */
  padding?: ContainerPadding;
  
  /** Center container horizontally */
  center?: boolean;
  
  /** Render as different HTML element */
  as?: ContainerElement;
  
  /** Background color preset */
  bgColor?: BackgroundColor;
  
  /** Text color preset */
  textColor?: TextColor;
  
  /** Force full width ignoring size */
  fullWidth?: boolean;
  
  /** Add inner wrapper for content alignment */
  innerClassName?: string;
}