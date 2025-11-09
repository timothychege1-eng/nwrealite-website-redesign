
import React from 'react';
import { TEAM_DATA } from '../constants';

const Team: React.FC = () => {
  return (
    <section className="py-20 bg-teal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Meet Our Leadership Team
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            The driving force behind our success is a team of dedicated and experienced professionals.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_DATA.map(member => (
            <div key={member.id} className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4">
                <img 
                  className="rounded-full object-cover w-full h-full shadow-lg" 
                  src={member.imageUrl} 
                  alt={member.name}
                />
              </div>
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-red-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;