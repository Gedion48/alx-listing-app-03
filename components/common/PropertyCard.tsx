import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PropertyProps } from "@/interfaces";

const PropertyCard: React.FC<{ property: PropertyProps }> = ({ property }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="50%" stopColor="#E5E7EB" />
            </linearGradient>
          </defs>
          <path
            fill="url(#half)"
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image Section */}
      <div className="relative h-48 w-full">
        <Image
          src={property.image}
          alt={property.name}
          fill
          className="object-cover"
          quality={80}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src =
              "https://via.placeholder.com/400x300?text=Property+Image";
          }}
        />
        {property.discount && (
          <div className="absolute top-3 right-3 bg-[#34967C] text-white px-2 py-1 rounded-md text-xs font-bold">
            {property.discount}% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title + Location */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
            {property.name}
          </h3>
        </div>
        <div className="flex items-center text-sm text-gray-600 mb-2">
          {property.address.city}, {property.address.state},{" "}
          {property.address.country}
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center mr-2">
            {renderStars(property.rating)}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {property.rating.toFixed(1)}
          </span>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-3">
          {property.category.slice(0, 2).map((cat, index) => (
            <span
              key={index}
              className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
            >
              {cat}
            </span>
          ))}
          {property.category.length > 2 && (
            <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
              +{property.category.length - 2} more
            </span>
          )}
        </div>

        {/* Offers */}
        <div className="flex items-center text-sm text-gray-600 mb-3 space-x-4">
          <span>
            {property.offers.bed} bed{property.offers.bed !== "1" ? "s" : ""}
          </span>
          <span>
            {property.offers.shower} bath
            {property.offers.shower !== "1" ? "s" : ""}
          </span>
          <span>{property.offers.occupants} guests</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-[#34967C]">
            {formatPrice(property.price)}
            <span className="text-sm font-normal text-gray-600"> /night</span>
          </div>
          <Link href={`/property/${property.id}`}>
            <button className="text-sm font-medium text-[#34967C] hover:text-[#2a7a63]">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
