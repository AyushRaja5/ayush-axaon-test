"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative w-full bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800">
      <div className="mx-auto p-4">

        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 dark:text-white">
            Build a software that scales with your ambition
          </h2>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            Partner with Axaon to design, build and scale reliable digital products
          </p>

          <button
            className="
              mt-4
              px-8 py-3
              bg-[#1A4D73]
              text-white
              rounded-lg
              h-[60px]
              w-[280px]
              font-medium
              hover:bg-[#163E5C]
              transition-colors
            "
          >
            Book a discovery call
          </button>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6">

          <div className="relative w-30 h-15">
            <Image
              src="/logo.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>

          <p className="text-md text-500 dark:text-400">
            @copyright 2026 (Ayush)
          </p>

        </div>
      </div>
    </footer>
  );
}
