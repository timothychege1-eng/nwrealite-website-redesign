
import React from 'react';
import { PROPERTIES_DATA } from '../constants';
import PropertyCard from './PropertyCard';

const FeaturedProperties: React.FC = () => {
  return (
    <section id="properties" className="py-20 bg-teal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Featured Properties
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Explore a selection of our premier properties available for sale and rent.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES_DATA.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
         <div className="text-center mt-12">
            <a href="#" className="bg-red-600 text-white hover:bg-red-700 font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105">
                View All Listings
            </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;