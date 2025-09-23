<<<<<<< HEAD
// pages/index.tsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/components/layout/Footer";
import { properties } from "@/constants/properties";
import Header from "@/components/layout/Header";
import { HERO_BANNER, FILTERS, PROPERTYLISTINGSAMPLE } from "@/constants";
import Pill from "@/components/common/Pill";
import PropertyCard from "@/components/common/PropertyCard";
import Image from "next/image";
import { PropertyProps } from "@/interfaces";

const Home: React.FC = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [properties, setProperties] = useState<PropertyProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all properties when component mounts
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError(null);

        // API call to fetch all properties
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/properties`
        );
        return response.data;
      } catch (error) {
        console.error("Error fetching properties:", error);
        setError("Failed to load properties. Please try again later.");
        // Fallback to static data if API fails
        setProperties(PROPERTYLISTINGSAMPLE);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []); // Run once when component mounts

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  // Filter properties based on active filters
  const filteredProperties =
    activeFilters.length === 0
      ? properties
      : properties.filter((property) =>
          activeFilters.some((filter) =>
            property.category?.some((cat) =>
              cat.toLowerCase().includes(filter.toLowerCase())
            )
          )
        );

  return (
    <>
      <Header />

      <div className="p-6 flex flex-col space-y-5">
        {/* Hero Section */}
        <section className="relative h-[150px] sm:h-[300px] md:h-[400px] lg:h-[500px] w-full px-4">
          <div className="relative h-full w-full rounded-lg overflow-hidden">
            <Image
              src={HERO_BANNER}
              alt="Hero Background"
              fill
              priority
              className="object-cover"
              quality={80}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
              <h1 className="text-7xl sm:text-4xl md:text-7xl font-bold text-white mb-2 sm:mb-4">
                Find Your Favourite
                <br />
                Place Here!
              </h1>
              <p className="text-sm sm:text-xl text-white max-w-xs sm:max-w-2xl mb-4 sm:mb-8">
                The best prices for over 2 million properties worldwide
              </p>
              <button className="bg-[#34967C] hover:bg-[#2D7F6A] text-white px-6 py-2 sm:px-8 sm:py-3 rounded-lg text-sm sm:text-lg font-medium transition">
                Explore Now
              </button>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-between">
              {FILTERS.map((filter, index) => (
                <Pill
                  key={index}
                  label={filter}
                  active={activeFilters.includes(filter)}
                  onClick={() => toggleFilter(filter)}
                />
              ))}
            </div>

            {activeFilters.length > 0 && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => setActiveFilters([])}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Listing Section */}
        <section>
          <div className="mx-auto px-4 sm:px-6 lg:px-8">
            {/* Loading */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#34967C]"></div>
                <p className="mt-4 text-gray-600">
                  Loading amazing properties...
                </p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="text-center py-12">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                  <p className="text-red-600 font-medium">⚠️ {error}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            )}

            {/* Properties */}
            {!loading && (
              <>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Properties for You
                  </h2>
                  <p className="text-gray-600">
                    {activeFilters.length > 0
                      ? `Showing ${filteredProperties.length} properties matching your filters`
                      : `Explore our collection of ${properties.length} amazing properties`}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProperties.map((property, index) => (
                    <PropertyCard
                      key={property.id || index}
                      property={property}
                    />
                  ))}
                </div>

                {filteredProperties.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <svg
                        className="w-16 h-16 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-2a1 1 0 011-1h1a1 1 0 011 1v2"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">
                      No properties found
                    </h3>
                    <p className="text-gray-500">
                      Try adjusting your filters to see more results.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
=======
import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "@/components/layout/Layout";
import PropertyCard from "@/components/property/PropertyCard";

export default function Home() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        // Replace this with your real API endpoint later
        const response = await axios.get("/api/properties");
        setProperties(response.data);
      } catch (err: any) {
        console.error("Error fetching properties:", err);
        setError("Failed to load properties. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <Layout>
        <p className="text-center text-gray-500">Loading properties...</p>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <p className="text-center text-red-500">{error}</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <h2 className="text-2xl font-semibold mb-6">Featured Listings</h2>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
>>>>>>> 4fbd49e26e553d097930661aec54ad17c7617eab
      </div>

      <Footer />
    </>
  );
};

export default Home;
