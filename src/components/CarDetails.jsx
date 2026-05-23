"use client";

import { useWishlist } from "../contexts/WishlistContext";
import {
  ArrowLeft,
  Heart,
  Users,
  Fuel,
  Calendar,
  Gauge,
  Cog,
  Car,
  Check,
  Zap,
} from "lucide-react";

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

export default function CarDetails({ car, onBack }) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(car.id);

  const handleWishlistClick = () => {
    if (inWishlist) {
      removeFromWishlist(car.id);
    } else {
      addToWishlist(car);
    }
  };

  const specs = [
    { icon: Users, label: "Seating", value: `${car.seatingCapacity} People` },
    { icon: Fuel, label: "Fuel Type", value: car.fuelType },
    { icon: Calendar, label: "Year", value: car.year },
    {
      icon: Gauge,
      label: "Mileage",
      value: `${car.mileage.toLocaleString()} mi`,
    },
    { icon: Cog, label: "Transmission", value: car.transmission },
    { icon: Car, label: "Body Type", value: car.bodyType },
  ];

  return (
    <div className="animate-fadeIn max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-surface-300 dark:text-surface-700 hover:text-surface-900 dark:hover:text-white transition-colors group"
      >
        <ArrowLeft
          size={18}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="text-sm font-medium">Back to search</span>
      </button>

      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="relative h-72 sm:h-96 bg-surface-100 dark:bg-surface-800">
          <img
            src={car.image || "/placeholder.svg"}
            alt={car.brand + " " + car.model}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div
            className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
              fuelBadgeStyles[car.fuelType] || "bg-gray-100 text-gray-700"
            }`}
          >
            {car.fuelType === "Electric" && <Zap size={12} />}
            {car.fuelType}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow-lg">
              {car.brand} {car.model}
            </h1>
            <p className="text-white/60 mt-1 text-sm">
              {car.year} &middot; {car.mileage.toLocaleString()} miles
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              ${car.price.toLocaleString()}
            </p>
            <button
              onClick={handleWishlistClick}
              className={`px-5 py-2.5 rounded-xl flex items-center gap-2 font-semibold text-sm transition-all ${
                inWishlist
                  ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                  : "glass-card text-surface-700 dark:text-surface-300 hover:shadow-md"
              }`}
            >
              <Heart className={inWishlist ? "fill-current" : ""} size={16} />
              <span>{inWishlist ? "Saved" : "Save"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col items-center p-4 bg-surface-50/80 dark:bg-white/[0.03] rounded-2xl border border-surface-200/40 dark:border-white/5"
              >
                <spec.icon
                  size={20}
                  className="mb-2 text-primary-500/70"
                />
                <span className="text-[11px] text-surface-300 dark:text-surface-700 uppercase tracking-wider font-medium">
                  {spec.label}
                </span>
                <span className="font-semibold text-sm mt-0.5">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold mb-3">About this car</h2>
            <p className="text-surface-300 dark:text-surface-700 leading-relaxed text-sm">
              {car.description}
            </p>
          </div>

          {car.features && car.features.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3">Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {car.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2.5 p-3 bg-surface-50/80 dark:bg-white/[0.03] rounded-xl border border-surface-200/40 dark:border-white/5"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0">
                      <Check
                        size={12}
                        className="text-primary-600 dark:text-primary-400"
                      />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
