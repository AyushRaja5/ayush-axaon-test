import Image from 'next/image';

interface Brand {
  id: number;
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const brands: Brand[] = [
  { id: 1, name: 'Google', src: '/google-logo.png', alt: 'Google logo', width: 150, height: 50 },
  { id: 2, name: 'AWS', src: '/aws-logo.png', alt: 'AWS logo', width: 100, height: 60 },
  { id: 3, name: 'Deloitte', src: '/deloitte-logo.png', alt: 'Deloitte logo', width: 180, height: 50 },
];

const BrandCollab = () => {
  return (
    <div className="relative p-8 overflow-hidden bg-transparent">
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-lg font-medium text-gray-700 dark:text-gray-300">
          Trusted by startups and enterprises across fintech, health and SaaS
        </p>

        <div className="mt-6 mb-8 mx-auto w-1/3 border-t border-black/80"></div>

        <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">

          <div className="hidden md:block flex-shrink-0">
            <Image
              src="/robot-peeking-left.png"
              alt="Robot Graphic Left"
              width={80}
              height={112}
              className="object-contain"
            />
          </div>

          {brands.map((brand) => (
            <div
              key={brand.id}
              className="p-4 bg-transparent transition duration-300 transform hover:scale-105"
            >
              <Image
                src={brand.src}
                alt={brand.alt}
                width={brand.width}
                height={brand.height}
                className="object-contain opacity-90 hover:opacity-100"
              />
            </div>
          ))}

          <div className="hidden md:block flex-shrink-0">
            <Image
              src="/robot-peeking-right.png"
              alt="Robot Graphic Right"
              width={80}
              height={112}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandCollab;
