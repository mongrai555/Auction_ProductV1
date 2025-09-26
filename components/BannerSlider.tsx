'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  bgColor: string;
  textColor: string;
  emoji: string;
}

interface BannerSliderProps {
  slides?: BannerSlide[];
  autoScrollInterval?: number;
  className?: string;
}

export default function BannerSlider({ 
  slides = defaultSlides, 
  autoScrollInterval = 5000,
  className = ""
}: BannerSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll effect
  useEffect(() => {
    if (!isHovered && slides.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        );
      }, autoScrollInterval);

      return () => clearInterval(interval);
    }
  }, [isHovered, slides.length, autoScrollInterval]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(
      currentIndex === 0 ? slides.length - 1 : currentIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex(
      currentIndex === slides.length - 1 ? 0 : currentIndex + 1
    );
  };

  if (slides.length === 0) return null;

  return (
    <div 
      className={`relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slides */}
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative">
            <div 
              className={`w-full h-full ${slide.bgColor} flex items-center justify-center relative`}
            >
              <div className="container mx-auto px-4 text-center">
                <div className="max-w-4xl mx-auto">
                  {/* Emoji - Hide in dark mode */}
                  <div className="text-6xl sm:text-7xl lg:text-8xl mb-4 dark:hidden">
                    {slide.emoji}
                  </div>
                  
                  {/* Title */}
                  <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${slide.textColor}`}>
                    {slide.title}
                  </h1>
                  
                  {/* Subtitle */}
                  <h2 className={`text-lg sm:text-xl lg:text-2xl mb-4 ${slide.textColor} opacity-90`}>
                    {slide.subtitle}
                  </h2>
                  
                  {/* Description */}
                  <p className={`text-base sm:text-lg mb-8 ${slide.textColor} opacity-80 leading-relaxed`}>
                    {slide.description}
                  </p>
                  
                  {/* Call to Action Button */}
                  <Link
                    href={slide.buttonLink}
                    className="inline-block bg-white text-gray-800 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg text-sm sm:text-base"
                  >
                    {slide.buttonText}
                  </Link>
                </div>
              </div>
              
              {/* Gradient overlay for better text readability */}
              <div className="absolute inset-0 bg-black bg-opacity-10"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-200 z-10"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-200 z-10"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-white scale-125' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-30 text-white px-3 py-1 rounded-full text-sm z-10">
        {currentIndex + 1} / {slides.length}
      </div>

      {/* Auto-scroll pause indicator */}
      {isHovered && (
        <div className="absolute top-4 left-4 bg-black bg-opacity-30 text-white px-3 py-1 rounded-full text-sm z-10">
          ⏸️ Paused
        </div>
      )}
    </div>
  );
}

// Default banner slides
const defaultSlides: BannerSlide[] = [
  {
    id: 1,
    title: "ประมูลสินค้าออนไลน์",
    subtitle: "แพลตฟอร์มประมูลที่ดีที่สุด",
    description: "ค้นหาสินค้าคุณภาพดี ราคาดี จากผู้ขายทั่วประเทศ เริ่มต้นประมูลได้ตั้งแต่ 1 บาท",
    buttonText: "เริ่มประมูลเลย",
    buttonLink: "#auctions",
    bgColor: "bg-gradient-to-br from-orange-600 via-orange-700 to-red-700 dark:from-blue-800 dark:via-blue-900 dark:to-black",
    textColor: "text-white",
    emoji: "🏆"
  },
  {
    id: 2,
    title: "สินค้าพรีเมียม",
    subtitle: "คอลเลกชันสุดเอ็กซ์คลูซีฟ",
    description: "ประมูลสินค้าหายาก ของสะสม และไอเทมพิเศษที่หาไม่ได้จากที่อื่น",
    buttonText: "ดูสินค้าพรีเมียม",
    buttonLink: "/premium",
    bgColor: "bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 dark:from-blue-700 dark:via-indigo-800 dark:to-blue-900",
    textColor: "text-white",
    emoji: "💎"
  },
  {
    id: 3,
    title: "โปรโมชันพิเศษ",
    subtitle: "ลดราคาสูงสุด 70%",
    description: "ช่วงเวลาทองของการประมูล สินค้าคุณภาพดีราคาถูกกว่าปกติ อย่าพลาดโอกาสนี้",
    buttonText: "ดูโปรโมชัน",
    buttonLink: "/promotions",
    bgColor: "bg-gradient-to-br from-orange-400 via-orange-500 to-yellow-500 dark:from-indigo-700 dark:via-blue-600 dark:to-cyan-700",
    textColor: "text-white",
    emoji: "🎉"
  },
  {
    id: 4,
    title: "ขายสินค้าของคุณ",
    subtitle: "สร้างรายได้เสริม",
    description: "นำสินค้าของคุณมาขายประมูล ง่าย สะดวก ปลอดภัย ได้เงินจริง",
    buttonText: "เริ่มขายเลย",
    buttonLink: "/sell",
    bgColor: "bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 dark:from-slate-800 dark:via-blue-800 dark:to-indigo-900",
    textColor: "text-white",
    emoji: "💰"
  }
];