
import React from 'react';
import type { Property, Service, TeamMember, Testimonial } from './types';

const BuildingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0v-4a2 2 0 012-2h6a2 2 0 012 2v4m-6 0a2 2 0 002 2h2a2 2 0 002-2v0" />
    </svg>
);
const ChartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

const KeyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    </svg>
);

const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const WrenchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.472-2.472a3.375 3.375 0 00-4.773-4.773L6.75 11.42m5.877 5.877l-5.877-5.877m0 0a3.375 3.375 0 01-4.773-4.773L3.75 6.75m0 0l2.472 2.472" />
    </svg>
);

const ClipboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);


export const SERVICES_DATA: Service[] = [
  {
    icon: <BuildingIcon />,
    title: 'Property Management',
    description: 'Comprehensive management services to maximize the value and performance of your real estate assets.'
  },
  {
    icon: <ChartIcon />,
    title: 'Valuation & Advisory',
    description: 'Accurate and reliable property valuations for all types of real estate, guiding your investment decisions.'
  },
  {
    icon: <KeyIcon />,
    title: 'Property Agency',
    description: 'Expert letting and sales services, connecting property owners with qualified tenants and buyers.'
  },
  {
    icon: <LocationIcon />,
    title: 'Site Acquisition',
    description: 'Strategic identification and acquisition of sites for development, expansion, and investment purposes.'
  },
  {
    icon: <WrenchIcon />,
    title: 'Facilities Management',
    description: 'Integrated facilities management solutions to ensure optimal operation and maintenance of your property.'
  },
  {
    icon: <ClipboardIcon />,
    title: 'Project Management',
    description: 'Professional oversight of real estate projects from conception to completion, ensuring on-time, on-budget delivery.'
  }
];

export const PROPERTIES_DATA: Property[] = [
  {
    id: 1,
    title: 'Luxury Villa in Karen',
    type: 'For Sale',
    price: 'Ksh 85,000,000',
    imageUrl: 'https://picsum.photos/seed/villa1/600/400',
    beds: 5,
    baths: 5,
    area: 6500,
    location: 'Karen, Nairobi'
  },
  {
    id: 2,
    title: 'Modern Apartment in Westlands',
    type: 'For Rent',
    price: 'Ksh 150,000 /mo',
    imageUrl: 'https://picsum.photos/seed/apartment1/600/400',
    beds: 3,
    baths: 2,
    area: 2200,
    location: 'Westlands, Nairobi'
  },
  {
    id: 3,
    title: 'Commercial Space on Mombasa Road',
    type: 'For Rent',
    price: 'Ksh 300,000 /mo',
    imageUrl: 'https://picsum.photos/seed/commercial1/600/400',
    beds: 0,
    baths: 4,
    area: 5000,
    location: 'Mombasa Road, Nairobi'
  },
  {
    id: 4,
    title: 'Cozy Townhouse in Lavington',
    type: 'For Sale',
    price: 'Ksh 45,000,000',
    imageUrl: 'https://picsum.photos/seed/townhouse1/600/400',
    beds: 4,
    baths: 3,
    area: 3500,
    location: 'Lavington, Nairobi'
  },
   {
    id: 5,
    title: 'Penthouse with City Views',
    type: 'For Rent',
    price: 'Ksh 250,000 /mo',
    imageUrl: 'https://picsum.photos/seed/penthouse/600/400',
    beds: 4,
    baths: 4,
    area: 4000,
    location: 'Kilimani, Nairobi'
  },
  {
    id: 6,
    title: 'Spacious Maisonette in Runda',
    type: 'For Sale',
    price: 'Ksh 95,000,000',
    imageUrl: 'https://picsum.photos/seed/maisonette/600/400',
    beds: 6,
    baths: 6,
    area: 7200,
    location: 'Runda, Nairobi'
  }
];


export const TEAM_DATA: TeamMember[] = [
    { id: 1, name: 'Maina G. Mwangi', role: 'Managing Director', imageUrl: 'https://picsum.photos/seed/maina/400/400' },
    { id: 2, name: 'Gikonyo Gitonga', role: 'Chairman', imageUrl: 'https://picsum.photos/seed/gikonyo/400/400' },
    { id: 3, name: 'Catherine K. Maina', role: 'Head of Property Mngmt', imageUrl: 'https://picsum.photos/seed/catherine/400/400' },
    { id: 4, name: 'David N. Mbugua', role: 'Head of Valuation', imageUrl: 'https://picsum.photos/seed/david/400/400' },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
    { 
        id: 1, 
        quote: "NW Realite's property management team has been exceptional. They are professional, responsive, and have significantly improved our property's performance.",
        author: 'John Doe',
        company: 'Director, ABC Investments'
    },
    { 
        id: 2, 
        quote: "The valuation report we received was thorough, accurate, and delivered on time. Their advisory service was invaluable in our recent acquisition.",
        author: 'Jane Smith',
        company: 'CEO, Kazi Corp'
    },
    { 
        id: 3, 
        quote: "Finding a tenant for our commercial space was seamless thanks to their agency team. They handled everything with utmost professionalism.",
        author: 'Peter Jones',
        company: 'Private Property Owner'
    },
];