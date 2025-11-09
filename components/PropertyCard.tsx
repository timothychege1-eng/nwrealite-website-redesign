
import React from 'react';
import type { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const BedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
    </svg>
);
const BathIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
    </svg>
);
const AreaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" />
    </svg>
);


const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="bg-teal-900 rounded-lg overflow-hidden shadow-lg hover:shadow-red-600/20 transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={property.imageUrl} alt={property.title} />
        <div className={`absolute top-0 right-0 m-2 px-2 py-1 text-xs font-bold text-white rounded-md ${property.type === 'For Sale' ? 'bg-green-600' : 'bg-blue-600'}`}>
          {property.type}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-1 truncate group-hover:text-red-500 transition-colors">{property.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{property.location}</p>
        <p className="text-2xl font-bold text-red-600 mb-4">{property.price}</p>
        <div className="flex items-center justify-between text-gray-300 border-t border-teal-700 pt-4">
            <div className="flex items-center">
                <BedIcon />
                <span>{property.beds} Beds</span>
            </div>
            <div className="flex items-center">
                <BathIcon />
                <span>{property.baths} Baths</span>
            </div>
            <div className="flex items-center">
                <AreaIcon />
                <span>{property.area} sqft</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;