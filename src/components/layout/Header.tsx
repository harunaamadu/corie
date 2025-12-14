"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Input } from "../ui/input";
import { motion } from "framer-motion";
import HeaderActions from "./HeaderActions";
import { Button } from "../ui/button";
import { Search, X } from "lucide-react";

interface HeaderLink {
  href: string;
  label: string;
}

interface HeaderProps {
  logoSrc?: string;
  altText?: string;
  logoTitle?: string;
  logoLink?: string;
  links?: HeaderLink[];
  showSearch?: boolean;
}

const defaultProps: Partial<HeaderProps> = {
  logoSrc: "/logo.png",
  altText: "Corie Logo",
  logoTitle: "Corie",
  logoLink: "/",
  links: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  showSearch: true,
};

const Header: React.FC<HeaderProps> = ({
  logoSrc = defaultProps.logoSrc,
  altText = defaultProps.altText,
  logoTitle = defaultProps.logoTitle,
  logoLink = defaultProps.logoLink,
  links = defaultProps.links,
  showSearch = defaultProps.showSearch,
}) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);
  const [isSearchbarOpen, setIsSearchbarOpen] = useState(false);

  // Safe defaults
  const safeLogoSrc = logoSrc ?? "";
  const safeAltText = altText ?? "";
  const safeLogoTitle = logoTitle ?? "";
  const safeLogoLink = logoLink ?? "/";
  const safeLinks = links ?? [];
  const safeShowSearch = showSearch ?? true;

  // Determine what to render
  const hasLogoImage = safeLogoSrc.length > 0 && !hasImageError;
  const hasLogoText = safeLogoTitle.length > 0;
  const shouldRenderLogo = hasLogoImage || hasLogoText;

  // Reset loading states when src changes
  useEffect(() => {
    if (safeLogoSrc) {
      setIsImageLoaded(false);
      setHasImageError(false);
    }
  }, [safeLogoSrc]);

  // Check if image exists and loads properly
  useEffect(() => {
    if (!safeLogoSrc) {
      setHasImageError(true);
      return;
    }

    const img = new Image();
    img.src = safeLogoSrc;

    img.onload = () => {
      setIsImageLoaded(true);
      setHasImageError(false);
    };

    img.onerror = () => {
      setIsImageLoaded(false);
      setHasImageError(true);
    };
  }, [safeLogoSrc]);

  const toggleSearchbar = () => {
    setIsSearchbarOpen(!isSearchbarOpen);
    console.log("Toggled searchbar");
  };

  return (
    <header className="layout-container container-bg py-2 md:py-4 sticky top-0 w-full z-50 overflow-y-hidden">
      <motion.div
        className="flex items-center justify-between md:space-x-6"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Logo Section */}
        <div className="flex items-center min-h-8 md:min-h-10">
          {shouldRenderLogo ? (
            <Link
              href={safeLogoLink}
              className="flex items-center gap-2 font-bold text-lg md:text-2xl hover:opacity-90 transition-opacity"
              aria-label={safeLogoTitle || "Home"}
            >
              {/* Logo Image Container - Shows only when loaded */}
              {hasLogoImage && (
                <div className="relative">
                  {/* Loading skeleton */}
                  {!isImageLoaded && (
                    <div className="h-8 w-8 md:h-10 md:w-10 bg-muted animate-pulse rounded" />
                  )}

                  {/* Actual image - hidden until loaded */}
                  <img
                    src={safeLogoSrc}
                    alt={safeAltText || safeLogoTitle || "Logo"}
                    className={`h-8 w-auto md:h-10 transition-opacity duration-300 ${
                      isImageLoaded
                        ? "opacity-100"
                        : "opacity-0 absolute inset-0"
                    }`}
                    loading="lazy"
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setHasImageError(true)}
                  />
                </div>
              )}

              {/* Logo Text */}
              {hasLogoText && (
                <span
                  className={`transition-all duration-300 ${
                    hasLogoImage && !isImageLoaded ? "ml-0" : "ml-2"
                  } ${hasLogoImage ? "hidden sm:inline" : ""}`}
                >
                  {safeLogoTitle}
                </span>
              )}
            </Link>
          ) : (
            <div className="h-8 md:h-10" /> // Spacer when no logo
          )}
        </div>

        {/* Search Bar */}
        {safeShowSearch && (
          <div className="hidden lg:flex flex-1 max-w-2xl xl:mx-8">
            <Input
              type="search"
              placeholder="Search..."
              aria-label="Search"
              className="w-full focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
        )}

        {/* Navigation */}
        {safeLinks.length > 0 && (
          <nav
            className="hidden lg:block flex-1 md:flex-none md:mx-12"
            aria-label="Main navigation"
          >
            <ul className="flex items-center justify-end gap-3 md:gap-4 lg:gap-6">
              {safeLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="text-sm md:text-base text-foreground/80 hover:text-primary! transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Search Button for Mobile */}
        {safeShowSearch && (
          <div className="flex lg:hidden">
            <Button variant="ghost" size="icon" onClick={toggleSearchbar}>
              <Search size={20} />
            </Button>
          </div>
        )}

        {/* Searchbar for mobile */}
        {safeShowSearch && (
          <motion.div
            className="flex items-center justify-center lg:hidden absolute inset-0 bg-card shadow-md z-50 px-4"
            initial={{ height: 0, opacity: 0 }}
            animate={
              isSearchbarOpen
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            style={{ overflow: "hidden" }}
          >
            <Input
              type="search"
              placeholder="Search..."
              aria-label="Search"
              className="w-full focus-visible:ring-2 focus-visible:ring-primary"
            />
            
            <Button
              variant="ghost"
              size="icon"
                onClick={toggleSearchbar}
                className="ml-2"
            >
              <X size={20} />
            </Button>
          </motion.div>
        )}

        {/* Action buttons */}
        <HeaderActions />
      </motion.div>
    </header>
  );
};

export default Header;
