"use client";

import { useState, useEffect } from "react";
import { fetchCars } from "../services/api";
import CarCard from "./CarCard";
import SearchFilters from "./SearchFilters";
import Pagination from "./Pagination";
import { ArrowUpDown, Loader, Sparkles, Car } from "lucide-react";

export default function CarList({ onSelectCar }) {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    fuelType: "",
    seatingCapacity: "",
  });
  const [sortOrder, setSortOrder] = useState("default");

  const carsPerPage = 9;

  useEffect(() => {
    const loadCars = async () => {
      try {
        setLoading(true);
        const data = await fetchCars();
        setCars(data);
        setFilteredCars(data);
      } catch (err) {
        setError("Failed to load cars. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  useEffect(() => {
    let result = [...cars];

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(
        (car) =>
          car.brand.toLowerCase().includes(searchTerm) ||
          car.model.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.brand) {
      result = result.filter((car) => car.brand === filters.brand);
    }

    if (filters.minPrice) {
      result = result.filter((car) => car.price >= Number(filters.minPrice));
    }

    if (filters.maxPrice) {
      result = result.filter((car) => car.price <= Number(filters.maxPrice));
    }

    if (filters.fuelType) {
      result = result.filter((car) => car.fuelType === filters.fuelType);
    }

    if (filters.seatingCapacity) {
      result = result.filter(
        (car) => car.seatingCapacity >= Number(filters.seatingCapacity)
      );
    }

    if (sortOrder === "lowToHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredCars(result);
    setCurrentPage(1);
  }, [cars, filters, sortOrder]);

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const toggleSortOrder = () => {
    setSortOrder((current) => {
      if (current === "default") return "lowToHigh";
      if (current === "lowToHigh") return "highToLow";
      return "default";
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-80">
        <div className="relative">
          <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-xl animate-pulse" />
          <Loader className="relative animate-spin h-10 w-10 text-primary-500 mb-5" />
        </div>
        <p className="text-surface-300 dark:text-surface-700 font-medium">
          Finding amazing cars for you...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-8 rounded-2xl text-center max-w-md mx-auto mt-12">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Car className="h-8 w-8 text-red-500" />
        </div>
        <p className="text-red-600 dark:text-red-400 font-medium mb-4">
          {error}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 p-8 sm:p-12 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-500/30 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />
        <div className="relative z-1">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} className="text-white/80" />
            <span className="text-sm font-medium text-white/80 uppercase tracking-wider">
              Discover
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight">
            Find Your Dream Car
          </h2>
          <p className="text-white/70 max-w-lg text-sm sm:text-base leading-relaxed">
            Browse our curated collection of {cars.length} premium vehicles.
            Filter by brand, price, fuel type and more.
          </p>
        </div>
      </div>

      <SearchFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        brands={[...new Set(cars.map((car) => car.brand))]}
        fuelTypes={[...new Set(cars.map((car) => car.fuelType))]}
      />

      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">
          <span className="text-surface-300 dark:text-surface-700 font-normal">
            Showing{" "}
          </span>
          {filteredCars.length}{" "}
          <span className="text-surface-300 dark:text-surface-700 font-normal">
            {filteredCars.length === 1 ? "car" : "cars"}
          </span>
        </h2>
        <button
          onClick={toggleSortOrder}
          className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl text-sm font-medium hover:shadow-md transition-all"
        >
          <ArrowUpDown size={14} className="text-primary-500" />
          <span>
            {sortOrder === "default"
              ? "Sort by Price"
              : sortOrder === "lowToHigh"
              ? "Low to High"
              : "High to Low"}
          </span>
        </button>
      </div>

      {filteredCars.length === 0 ? (
        <div className="glass-card p-12 rounded-2xl text-center">
          <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Car className="h-8 w-8 text-surface-300 dark:text-surface-700" />
          </div>
          <p className="text-surface-300 dark:text-surface-700 text-lg font-medium">
            No cars match your filters
          </p>
          <p className="text-surface-300/70 dark:text-surface-700/70 text-sm mt-1">
            Try adjusting your search criteria
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCars.map((car, index) => (
              <div
                key={car.id}
                className="animate-slideUp"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <CarCard car={car} onClick={() => onSelectCar(car)} />
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}
