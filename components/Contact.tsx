
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-teal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Have a question or need a consultation? We're here to help. Contact us today.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-teal-900 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
                <p className="text-gray-400 mb-6">Fill up the form and our team will get back to you within 24 hours.</p>
                <ul className="space-y-4 text-gray-300">
                    <li className="flex items-center">
                        <svg className="w-6 h-6 mr-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                        <span>+254 722 524 432</span>
                    </li>
                    <li className="flex items-center">
                        <svg className="w-6 h-6 mr-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        <span>info@nwrealite.co.ke</span>
                    </li>
                    <li className="flex items-center">
                        <svg className="w-6 h-6 mr-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span>Reliance Centre, 4th Floor, Woodvale Grove, Westlands, Nairobi</span>
                    </li>
                </ul>
            </div>
            <div className="bg-teal-900 p-8 rounded-lg">
                <form action="#" method="POST">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="first-name" className="block text-sm font-medium text-gray-300">First name</label>
                            <input type="text" name="first-name" id="first-name" className="mt-1 block w-full bg-teal-700 border-teal-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-red-600 focus:border-red-600" />
                        </div>
                        <div>
                            <label htmlFor="last-name" className="block text-sm font-medium text-gray-300">Last name</label>
                            <input type="text" name="last-name" id="last-name" className="mt-1 block w-full bg-teal-700 border-teal-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-red-600 focus:border-red-600" />
                        </div>
                        <div className="sm:col-span-2">
                             <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
                             <input type="email" name="email" id="email" className="mt-1 block w-full bg-teal-700 border-teal-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-red-600 focus:border-red-600" />
                        </div>
                         <div className="sm:col-span-2">
                             <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                             <textarea id="message" name="message" rows={4} className="mt-1 block w-full bg-teal-700 border-teal-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-red-600 focus:border-red-600"></textarea>
                        </div>
                    </div>
                    <div className="mt-6">
                        <button type="submit" className="w-full bg-red-600 text-white hover:bg-red-700 font-bold py-3 px-6 rounded-lg text-lg transition-transform transform hover:scale-105">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;