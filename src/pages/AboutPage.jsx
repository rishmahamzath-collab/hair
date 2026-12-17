import React from 'react';

export default function AboutPage({ onNavigate }) {
  return (
    <div>
      {/* Editorial Header */}
      <section className="mx-auto max-w-[1380px] px-6 pb-14 pt-20 text-center lg:px-12">
        <h1 className="font-serif text-5xl font-normal tracking-tight sm:text-7xl">
          Beyond the Chair
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#2A1812]/75 sm:text-lg">
          The philosophy and passion that define Miroir Chic
        </p>
      </section>

      {/* Full-Width Stylist Tools Banner */}
      <section className="w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1800&q=85"
          alt="Gold shears, brushes, and styling essentials"
          className="h-[340px] w-full object-cover sm:h-[480px]"
        />
      </section>

      {/* Warm Sand Split Section: A Vision for Modern Hairdressing */}
      <section className="bg-[#F5DFC2] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="mb-10 flex justify-end">
            <h2 className="font-serif text-4xl font-normal leading-tight sm:text-6xl lg:text-right">
              A Vision for Modern
              <br />
              Hairdressing
            </h2>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1200&q=85"
                alt="Sunlit Miroir Chic salon styling stations"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#2A1812]/85 sm:text-[17px]">
                Miroir Chic was founded on the principle that a great haircut is a blend of art and science. Our journey began with a simple idea: to create a tranquil, refined environment where clients receive personalized attention and stylists can perfect their craft.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('Services')}
                className="mt-8 rounded-full bg-[#421912] px-7 py-3 text-xs font-medium tracking-wide text-[#FAF5EE] transition hover:bg-[#2E100B]"
              >
                Explore Our Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cream Split Section: Simplicity and Precision */}
      <section className="bg-[#FAF5EE] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <h2 className="font-serif text-4xl font-normal sm:text-6xl">
            Simplicity and Precision
          </h2>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#2A1812]/85 sm:text-[17px]">
                We believe in enhancing natural beauty through technical skill and high-quality products. Our approach is collaborative; we listen to your needs and goals to create a look that is uniquely yours, ensuring you leave our salon feeling confident and refreshed.
              </p>
            </div>
            <div className="lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85"
                alt="Botanical luxury haircare apothecary bottles"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
