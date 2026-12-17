import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_SERVICES, STYLISTS, CLIENT_TESTIMONIALS } from '../data/salonData.js';
import ServiceCard from '../components/ServiceCard.jsx';
import StylistCard from '../components/StylistCard.jsx';

export default function HomePage({ onNavigate, onOpenBooking }) {
  return (
    <div>
      {/* Full-Bleed Editorial Hero */}
      <section className="relative flex min-h-[600px] items-end overflow-hidden bg-[#3B1B14] text-[#FAF5EE] lg:min-h-[740px]">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1800&q=85"
          alt="Editorial model portrait with glossy styled hair"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B100B]/90 via-[#2B100B]/35 to-[#421912]/40" />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 pb-16 pt-32 lg:px-12 lg:pb-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-5xl font-normal leading-[0.98] tracking-tight sm:text-7xl lg:text-[88px]">
                The Art
                <br />
                of Refined Hair
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pb-3">
              <p className="max-w-md text-base leading-relaxed text-[#FAF5EE]/90 sm:text-[17px]">
                Experience bespoke styling in a space dedicated to modern elegance and timeless precision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Services Preview */}
      <section className="mx-auto max-w-[1380px] px-6 py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#2A1812]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#421912]/70">Curated Rituals</p>
            <h2 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">Signature Services</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('Services')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#421912] hover:underline"
          >
            Explore Full Service Menu
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {SIGNATURE_SERVICES.map((service) => (
            <ServiceCard key={service.title} service={service} onBook={onOpenBooking} />
          ))}
        </div>
      </section>

      {/* Meet the Artists */}
      <section className="mx-auto max-w-[1380px] border-t border-[#2A1812]/15 px-6 py-24 lg:px-12">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#421912]/70">The Collective</p>
          <h2 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">Meet the Artists</h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {STYLISTS.map((stylist) => (
            <StylistCard key={stylist.name} stylist={stylist} />
          ))}
        </div>
      </section>

      {/* Warm Sand Split Section: Words from Our Clients */}
      <section className="bg-[#F5DFC2] text-[#2A1812]">
        <div className="mx-auto grid max-w-[1380px] lg:grid-cols-12">
          <div className="px-6 py-20 lg:col-span-6 lg:px-12 lg:py-24">
            <h2 className="font-serif text-5xl font-normal leading-[1.02] sm:text-6xl">
              Words from
              <br />
              Our Clients
            </h2>

            <div className="mt-14 space-y-12">
              {CLIENT_TESTIMONIALS.map((item) => (
                <div key={item.author} className="max-w-md">
                  <p className="text-sm font-medium text-[#2A1812]/80">{item.author}</p>
                  <p className="mt-2 text-[17px] leading-relaxed text-[#2A1812]">{item.quote}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
              alt="Client portrait showcasing silky hair finish"
              className="h-full min-h-[480px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-Width Salon Sanctuary Interior Banner */}
      <section className="relative h-[440px] w-full overflow-hidden sm:h-[580px]">
        <img
          src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1800&q=85"
          alt="Miroir Chic warm minimalist salon interior with arched mirrors"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2A1812]/15" />
      </section>
    </div>
  );
}
