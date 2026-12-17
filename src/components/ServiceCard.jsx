import React from 'react';

export default function ServiceCard({ service, onBook }) {
  return (
    <div className="group flex flex-col justify-between">
      <div>
        <div className="overflow-hidden bg-[#EFE6DA]">
          <img
            src={service.image}
            alt={service.title}
            className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[25px] font-normal text-[#2A1812]">{service.title}</h3>
          <span className="text-sm font-medium text-[#421912]">{service.price}</span>
        </div>
        {service.duration && (
          <p className="mt-1 text-xs uppercase tracking-wider text-[#2A1812]/50">
            {service.duration}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-[#2A1812]/75">
          {service.description || service.subtitle}
        </p>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => onBook(service.title)}
          className="rounded-full bg-[#421912] px-6 py-2 text-xs font-medium tracking-wide text-[#FAF5EE] transition hover:bg-[#2E100B]"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
