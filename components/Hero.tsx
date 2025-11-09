
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center">
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url('https://picsum.photos/seed/realestatebg/1920/1080')` }}
      ></div>
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-60"></div>
      <div className="relative z-10 p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
          Your Preferred <span className="text-red-600">Property Partner</span> in Kenya
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Delivering unparalleled service in property management, valuation, and agency with integrity and professionalism.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#properties"
            className="w-full sm:w-auto bg-red-600 text-white hover:bg-red-700 font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105"
          >
            View Properties
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold py-3 px-8 rounded-lg text-lg transition-all"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;