
import React from 'react';
import { TESTIMONIALS_DATA } from '../constants';

const QuoteIcon = () => (
    <svg className="h-12 w-12 text-teal-600" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M9.333 8h-2.667C3.167 8 0 11.167 0 14.667v8C0 26.167 3.167 29.333 6.667 29.333h8c3.5 0 6.667-3.167 6.667-6.667v-8c0-3.5-3.167-6.667-6.667-6.667H9.333zM25.333 8h-2.667c-3.5 0-6.667 3.167-6.667 6.667v8c0 3.5 3.167 6.667 6.667 6.667h8c3.5 0 6.667-3.167 6.667-6.667v-8c0-3.5-3.167-6.667-6.667-6.667h-2.667z" />
    </svg>
);

const Testimonials: React.FC = () => {
    return (
        <section className="py-20 bg-teal-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        What Our Clients Say
                    </h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        We pride ourselves on building lasting relationships and delivering results.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
                    {TESTIMONIALS_DATA.map((testimonial) => (
                        <div key={testimonial.id} className="bg-teal-800 p-8 rounded-lg shadow-lg">
                            <div className="mb-4">
                                <QuoteIcon />
                            </div>
                            <blockquote className="text-gray-300 italic">
                                "{testimonial.quote}"
                            </blockquote>
                            <cite className="block mt-4 text-right not-italic">
                                <span className="font-bold text-white">{testimonial.author}</span>
                                <br />
                                <span className="text-gray-400 text-sm">{testimonial.company}</span>
                            </cite>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;