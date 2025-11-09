// Fix: Import React to use the `React.ReactNode` type.
import React from 'react';

export interface Property {
  id: number;
  title: string;
  type: 'For Sale' | 'For Rent';
  price: string;
  imageUrl: string;
  beds: number;
  baths: number;
  area: number; // in sqft
  location: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  company: string;
}