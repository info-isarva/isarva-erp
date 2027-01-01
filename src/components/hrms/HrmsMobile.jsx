'use client';

import React from 'react';
import Image from 'next/image';
import { Apple } from 'lucide-react';

export default function HrmsMobile({ onOpenLightbox }) {
  return (
    <section id="mobile-hrms" className="section-padding bg-white scroll-mt-20">
      <div className="site-container">
        <div className="rounded-3xl bg-gradient-to-r from-purple-50/80 via-white to-purple-50/80 border border-gray-200/90 p-6 sm:p-8 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Content Column */}
            <div
              data-aos="fade-right"
              data-aos-duration="700"
              className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-[#7c3aed] font-bold text-xs mb-4">
                Mobile Self-Service App
              </div>

              <h2 className="mb-4">
                Run Your Workforce Operations{' '}
                <span className="bg-gradient-to-r from-[#7c3aed] via-indigo-600 to-[#059669] bg-clip-text text-transparent">
                  on the Go
                </span>
              </h2>

              <p className="mb-8 max-w-xl">
                Empower your employees to punch attendance with geofenced GPS, check leave balances, download encrypted salary slips, and receive instant corporate announcements from anywhere.
              </p>

              {/* App Store Download Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
                {/* Google Play Store Badge */}
                <div className="inline-flex min-h-[56px] items-center gap-3.5 rounded-2xl border border-gray-200 bg-white px-5 py-2.5 shadow-2xs cursor-default hover:border-gray-300 transition-colors">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
                    <path d="M3 1.5 13.5 12 3 22.5Z" fill="#00c3ff" />
                    <path d="M3 1.5 17 9 13.5 12Z" fill="#00d95f" />
                    <path d="M3 22.5 17 15l-3.5-3Z" fill="#ff3d47" />
                    <path d="M17 9l5 3-5 3-3.5-3Z" fill="#ffcf00" />
                  </svg>
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-heading">
                      GET IT ON
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-gray-900 mt-1 font-heading">
                      Google Play
                    </span>
                  </div>
                </div>

                {/* Apple App Store Badge */}
                <div className="inline-flex min-h-[56px] items-center gap-3.5 rounded-2xl border border-gray-200 bg-white px-5 py-2.5 shadow-2xs cursor-default hover:border-gray-300 transition-colors">
                  <Apple size={24} className="shrink-0 fill-slate-900 text-slate-900" aria-hidden="true" />
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-heading">
                      Download on the
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-gray-900 mt-1 font-heading">
                      App Store
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphic Mockup */}
            <div
              data-aos="fade-left"
              data-aos-delay="200"
              data-aos-duration="800"
              className="lg:col-span-5 flex justify-center"
            >
              <div
                className="relative cursor-zoom-in group max-w-[380px]"
                onClick={() => onOpenLightbox?.('/images/hrms/mockups/HRMS-mobile-mockup.png', 'ISARVA HRMS Mobile Self-Service App')}
                title="Click to enlarge"
              >
                <Image
                  src="/images/hrms/mockups/HRMS-mobile-mockup.png"
                  alt="ISARVA HRMS Mobile Self-Service App"
                  width={1200}
                  height={896}
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="w-full h-auto drop-shadow-xl transition-transform duration-300 group-hover:scale-105 object-contain"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
