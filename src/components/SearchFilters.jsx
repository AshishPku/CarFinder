"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function SearchFilters({
  filters,
  onFilterChange,
  brands,
  fuelTypes,
}) {
  const [showFilters, setShowFilters] = useState(false);

  const handleSearchChange = (e) => {
    onFilterChange({ search: e.target.value });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ [name]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      search: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      fuelType: "",
      seatingCapacity: "",
    });
  };

  const hasActiveFilters = () => {
    return Object.values(filters).some((value) => value !== "");
  };

  const activeCount = Object.values(filters).filter((v) => v !== "").length;

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-surface-300 dark:text-surface-700"
          size={18}
        />
        <input
          type="text"
          placeholder="Search by brand or model..."
          value={filters.search}
          onChange={handleSearchChange}
          className="w-full pl-11 pr-4 py-3.5 bg-surface-50/80 dark:bg-white/[0.03] border border-surface-200/60 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 dark:text-white text-sm placeholder:text-surface-300 dark:placeholder:text-surface-700 transition-all"
        />
      </div>

      <div className="mt-4 flex justify-between items-center">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm font-semibold text-surface-700 dark:text-surface-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
        >
          <SlidersHorizontal size={16} />
          <span>{showFilters ? "Hide Filters" : "Filters"}</span>
          {activeCount > 0 && (
            <span className="ml-1 px-2 py-0.5 bg-primary-500 text-white text-[10px] font-bold rounded-full">
              {activeCount}
            </span>
          )}
        </button>

        {hasActiveFilters() && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors"
          >
            <X size={14} />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {showFilters && (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5 uppercase tracking-wider">
              Brand
            </label>
            <select
              name="brand"
              value={filters.brand}
              onChange={handleFilterChange}
              className="w-full p-2.5 bg-surface-50/80 dark:bg-white/[0.03] border border-surface-200/60 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white text-sm"
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5 uppercase tracking-wider">
              Fuel Type
            </label>
            <select
              name="fuelType"
              value={filters.fuelType}
              onChange={handleFilterChange}
              className="w-full p-2.5 bg-surface-50/80 dark:bg-white/[0.03] border border-surface-200/60 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white text-sm"
            >
              <option value="">All Fuel Types</option>
              {fuelTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5 uppercase tracking-wider">
              Seating
            </label>
            <select
              name="seatingCapacity"
              value={filters.seatingCapacity}
              onChange={handleFilterChange}
              className="w-full p-2.5 bg-surface-50/80 dark:bg-white/[0.03] border border-surface-200/60 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white text-sm"
            >
              <option value="">Any Capacity</option>
              <option value="2">2+ Seats</option>
              <option value="4">4+ Seats</option>
              <option value="5">5+ Seats</option>
              <option value="7">7+ Seats</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5 uppercase tracking-wider">
              Min Price
            </label>
            <input
              type="number"
              name="minPrice"
              placeholder="$0"
              value={filters.minPrice}
              onChange={handleFilterChange}
              className="w-full p-2.5 bg-surface-50/80 dark:bg-white/[0.03] border border-surface-200/60 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white text-sm placeholder:text-surface-300 dark:placeholder:text-surface-700"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5 uppercase tracking-wider">
              Max Price
            </label>
            <input
              type="number"
              name="maxPrice"
              placeholder="No limit"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              className="w-full p-2.5 bg-surface-50/80 dark:bg-white/[0.03] border border-surface-200/60 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white text-sm placeholder:text-surface-300 dark:placeholder:text-surface-700"
            />
          </div>
        </div>
      )}
    </div>
  );
}
