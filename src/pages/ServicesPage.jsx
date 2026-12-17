import React from 'react';
import { SERVICE_CATEGORIES } from '../data/salonData.js';
import ServiceCard from '../components/ServiceCard.jsx';

export default function ServicesPage({ onOpenBooking }) {
  return (
    <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-12">
      <div className="border-b border-[#2A1812]/15 pb-10">
        <h1 className="font-serif text-5xl font-normal tracking-tight sm:text-7xl">
          Our Service Menu
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#2A1812]/75 sm:text-base">
          A complete list of our cutting, coloring, and treatment offerings
        </p>
      </div>

      <div className="mt-14 space-y-20">
        {SERVICE_CATEGORIES.map((group) => (
          <div key={group.category}>
            <h2 className="font-serif text-3xl font-normal text-[#2A1812] sm:text-4xl">
              {group.category}
            </h2>

            <div className="mt-7 grid gap-8 md:grid-cols-3">
              {group.items.map((service) => (
                <ServiceCard key={service.id} service={service} onBook={onOpenBooking} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
