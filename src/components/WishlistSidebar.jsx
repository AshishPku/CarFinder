"use client";

import { useWishlist } from "../contexts/WishlistContext";
import { X, Trash2, Heart } from "lucide-react";

export default function WishlistSidebar({ isOpen, onClose }) {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm z-10 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 w-80 glass shadow-2xl transform transition-transform duration-300 ease-out z-20 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 border-b border-surface-200/50 dark:border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Heart size={16} className="text-primary-500" />
            Wishlist
            {wishlist.length > 0 && (
              <span className="text-xs font-semibold text-surface-300 dark:text-surface-700">
                ({wishlist.length})
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-surface-100/80 dark:hover:bg-white/5 transition-colors"
            aria-label="Close wishlist"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 overflow-y-auto h-[calc(100vh-72px)]">
          {wishlist.length === 0 ? (
            <div className="text-center mt-16 px-4">
              <div className="w-16 h-16 bg-surface-100/80 dark:bg-white/[0.03] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart
                  size={28}
                  className="text-surface-300 dark:text-surface-700"
                />
              </div>
              <p className="text-surface-700 dark:text-surface-300 font-medium mb-1">
                No saved cars yet
              </p>
              <p className="text-xs text-surface-300 dark:text-surface-700">
                Tap the heart icon on any car to save it here
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {wishlist.map((car) => (
                <li
                  key={car.id}
                  className="glass-card rounded-xl overflow-hidden animate-slideIn"
                >
                  <div className="relative h-28 bg-surface-100 dark:bg-surface-800">
                    <img
                      src={car.image || "/placeholder.svg"}
                      alt={car.brand + " " + car.model}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeFromWishlist(car.id)}
                      className="absolute top-2 right-2 p-1.5 bg-white/90 dark:bg-surface-800/90 rounded-full shadow-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors backdrop-blur-sm"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={14} className="text-primary-500" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <p className="text-white text-sm font-bold">
                        ${car.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm">
                      {car.brand} {car.model}
                    </h3>
                    <p className="text-xs text-surface-300 dark:text-surface-700 mt-0.5">
                      {car.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
