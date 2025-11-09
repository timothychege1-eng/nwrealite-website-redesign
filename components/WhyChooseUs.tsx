
import React from 'react';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const Feature: React.FC<{ title: string; description: string }> = ({ title, description }) => (
    <li className="flex items-start">
        <div className="flex-shrink-0">
            <CheckIcon />
        </div>
        <div className="ml-4">
            <h4 className="text-lg font-bold text-white">{title}</h4>
            <p className="mt-1 text-gray-400">{description}</p>
        </div>
    </li>
);

const WhyChooseUs: React.FC = () => {
    return (
        <section id="about" className="py-20 bg-teal-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
                    <div>
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                            Why Partner with NW Realite?
                        </h2>
                        <p className="mt-4 text-lg text-gray-400">
                            We are committed to providing exceptional real estate services built on a foundation of integrity, expertise, and a deep understanding of the Kenyan property market.
                        </p>
                        <ul className="mt-8 space-y-6">
                            <Feature 
                                title="Unmatched Expertise"
                                description="Our team comprises seasoned professionals with extensive experience and knowledge in all aspects of real estate."
                            />
                            <Feature 
                                title="Client-Centric Approach"
                                description="Your goals are our priority. We offer personalized solutions and dedicated support to ensure your success."
                            />
                            <Feature 
                                title="Proven Track Record"
                                description="With years of successful transactions and satisfied clients, our results speak for themselves."
                            />
                             <Feature 
                                title="Integrity and Transparency"
                                description="We conduct our business with the highest ethical standards, ensuring trust and transparency in all our dealings."
                            />
                        </ul>
                    </div>
                    <div className="mt-10 lg:mt-0" aria-hidden="true">
                        <img className="relative mx-auto rounded-lg shadow-2xl" width={490} src="https://picsum.photos/seed/office/600/700" alt="Professional team meeting" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;