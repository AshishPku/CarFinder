"use client";

import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useWishlist } from "../contexts/WishlistContext";
import { Sun, Moon, Heart, Car, Github } from "lucide-react";
import WishlistSidebar from "./WishlistSidebar";

export default function Layout({ children }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const { wishlist } = useWishlist();
  const [showWishlist, setShowWishlist] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "dark bg-gradient-to-br from-surface-950 via-surface-900 to-surface-950 text-white"
          : "bg-gradient-to-br from-surface-50 via-white to-surface-100 text-surface-900"
      }`}
    >
      <header className="sticky top-0 z-10 glass border-b border-surface-200/50 dark:border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
            <div className="p-1.5 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg">
              <Car className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              CarFinder
            </span>
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowWishlist((prev) => !prev)}
              className="relative p-2.5 rounded-xl hover:bg-surface-100/80 dark:hover:bg-white/5 transition-all"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={
                  wishlist.length > 0
                    ? "text-primary-500"
                    : "text-surface-300 dark:text-surface-700"
                }
                size={20}
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-br from-primary-500 to-primary-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg shadow-primary-500/30">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl hover:bg-surface-100/80 dark:hover:bg-white/5 transition-all"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="text-amber-400" size={20} />
              ) : (
                <Moon className="text-surface-700" size={20} />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="border-t border-surface-200/50 dark:border-white/5 mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-surface-300 dark:text-surface-700">
              <Car className="h-4 w-4" />
              <span className="font-medium">CarFinder</span>
              <span>&middot;</span>
              <span>Find your perfect ride</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/AshishPku/CarFinder"
                target="_blank"
                rel="noopener noreferrer"
                className="text-surface-300 dark:text-surface-700 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
              >
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <WishlistSidebar
        isOpen={showWishlist}
        onClose={() => setShowWishlist(false)}
      />
    </div>
  );
}
