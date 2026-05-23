"use client";

import { useWishlist } from "../contexts/WishlistContext";
import { Heart, Users, Fuel, Calendar, Zap } from "lucide-react";

const fuelBadgeStyles = {
  Electric:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Hybrid:
    "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
  Gasoline:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Diesel:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
};

export default function CarCard({ car, onClick }) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const inWishlist = isInWishlist(car.id);

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(car.id);
    } else {
      addToWishlist(car);
    }
  };

  return (
    <div
      className="group glass-card rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-primary-500/5 dark:hover:shadow-primary-500/10 transform hover:-translate-y-1.5 transition-all duration-300"
      onClick={onClick}
    >
      <div className="relative h-52 bg-surface-100 dark:bg-surface-800 overflow-hidden">
        <img
          src={car.image || "/placeholder.svg"}
          alt={car.brand + " " + car.model}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            inWishlist
              ? "bg-primary-500 text-white shadow-lg shadow-primary-500/40 scale-110"
              : "bg-white/80 dark:bg-surface-800/80 text-surface-300 dark:text-surface-300 hover:bg-white dark:hover:bg-surface-700 shadow-sm backdrop-blur-sm"
          }`}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={inWishlist ? "fill-current" : ""} size={16} />
        </button>

        <div
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
            fuelBadgeStyles[car.fuelType] || "bg-gray-100 text-gray-700"
          }`}
        >
          {car.fuelType === "Electric" && <Zap size={12} />}
          {car.fuelType}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-2xl font-bold text-white drop-shadow-lg">
            ${car.price.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-3">
          <h3 className="font-bold text-lg leading-tight group-hover:text-primary-500 transition-colors">
            {car.brand} {car.model}
          </h3>
          <p className="text-xs text-surface-300 dark:text-surface-700 mt-0.5 font-medium">
            {car.year} &middot; {car.bodyType}
          </p>
        </div>

        <div className="flex items-center gap-3 pt-3 border-t border-surface-200/60 dark:border-white/5">
          <div className="flex items-center gap-1.5 text-xs text-surface-300 dark:text-surface-700">
            <Users size={14} className="text-primary-400" />
            <span>{car.seatingCapacity} seats</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-surface-300 dark:text-surface-700">
            <Fuel size={14} className="text-primary-400" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-surface-300 dark:text-surface-700">
            <Calendar size={14} className="text-primary-400" />
            <span>{car.year}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
