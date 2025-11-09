
import React from 'react';

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
);

const TwitterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-teal-900 border-t border-teal-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <a href="#home" className="text-white text-xl font-bold">
                NW<span className="text-red-600">Realite</span>
            </a>
            <p className="text-gray-400 text-sm">
                Your preferred property partner, offering comprehensive real estate solutions with professionalism and integrity since 1989.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#services" className="text-base text-gray-300 hover:text-white">Services</a></li>
              <li><a href="#properties" className="text-base text-gray-300 hover:text-white">Properties</a></li>
              <li><a href="#about" className="text-base text-gray-300 hover:text-white">About Us</a></li>
              <li><a href="#contact" className="text-base text-gray-300 hover:text-white">Contact</a></li>
            </ul>
          </div>
           <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
          <div>
             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Connect</h3>
             <p className="mt-4 text-base text-gray-300">
                Reliance Centre, 4th Flr<br/>
                Woodvale Grove, Westlands<br/>
                Nairobi, Kenya
             </p>
             <div className="mt-4 flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                    <span className="sr-only">Facebook</span>
                    <FacebookIcon className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                    <span className="sr-only">Twitter</span>
                    <TwitterIcon className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                    <span className="sr-only">LinkedIn</span>
                    <LinkedInIcon className="h-6 w-6" />
                </a>
             </div>
          </div>
        </div>
        <div className="mt-8 border-t border-teal-800 pt-8 md:flex md:items-center md:justify-between">
          <p className="text-base text-gray-400 md:mt-0 md:order-1">
            &copy; {new Date().getFullYear()} NW Realite Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;