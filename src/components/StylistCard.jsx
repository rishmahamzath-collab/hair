import React from 'react';

export default function StylistCard({ stylist }) {
  return (
    <div className="group">
      <div className="overflow-hidden bg-[#EFE6DA]">
        <img
          src={stylist.image}
          alt={stylist.name}
          className="aspect-[4/4.2] w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-5 font-serif text-[28px] font-normal text-[#2A1812]">{stylist.name}</h3>
      <p className="text-sm text-[#421912]/80">{stylist.role}</p>
      <p className="mt-2.5 text-sm leading-relaxed text-[#2A1812]/70">{stylist.bio}</p>
    </div>
  );
}
