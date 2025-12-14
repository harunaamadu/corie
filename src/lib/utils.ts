import { ContainerVariant } from "@/types";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

interface VariantConfig {
  size: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'default';
  padding: boolean | 'sm' | 'lg' | 'none';
  center: boolean;
  additionalClasses: string;
}

export const variantConfigs: Record<ContainerVariant, VariantConfig> = {
  default: {
    size: 'xl',
    padding: true,
    center: true,
    additionalClasses: '',
  },
  
  notification: {
    size: 'full',
    padding: 'sm',
    center: false,
    additionalClasses: 'text-sm font-medium bg-primary text-white',
  },
  
  header: {
    size: 'xl',
    padding: true,
    center: true,
    additionalClasses: 'sticky top-0 z-50 bg-white shadow-sm border-b',
  },
  
  hero: {
    size: 'xl',
    padding: 'lg',
    center: true,
    additionalClasses: 'min-h-[60vh] flex items-center',
  },
  
  section: {
    size: 'xl',
    padding: 'lg',
    center: true,
    additionalClasses: '',
  },
  
  content: {
    size: 'lg',
    padding: true,
    center: true,
    additionalClasses: 'prose max-w-none',
  },
  
  footer: {
    size: 'xl',
    padding: true,
    center: true,
    additionalClasses: 'bg-gray-900 text-white border-t border-gray-800',
  },
  
  fullscreen: {
    size: 'full',
    padding: false,
    center: false,
    additionalClasses: 'min-h-screen',
  },
  
  card: {
    size: 'default',
    padding: 'lg',
    center: false,
    additionalClasses: 'bg-white rounded-lg shadow-md',
  },
  
  sidebar: {
    size: 'sm',
    padding: true,
    center: false,
    additionalClasses: 'h-full bg-gray-50 border-r',
  },
  
  banner: {
    size: 'full',
    padding: 'sm',
    center: true,
    additionalClasses: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white',
  },
};

export const getVariantClasses = (variant: ContainerVariant): VariantConfig => {
  return variantConfigs[variant];
};