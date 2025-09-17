'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/Button';

const slides = [
  {
    id: 1,
    title: 'WAN 2.2',
    subtitle: 'WAN 2.2 Image generation',
    description: 'Generate stunning images with the latest WAN 2.2 model and improve the efficiency of your creative process with our enhanced AI model.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    buttonText: 'Try WAN 2.2'
  },
  {
    id: 2,
    title: 'Open Source',
    subtitle: 'FLUX1 Krea',
    description: 'Work fast, ship anywhere for FLUX1 Krea model. Craft, explore and flex powerful features while creating with enhanced workflow optimization for better results.',
    image: 'https://unsplash.com/photos/white-red-and-black-graffiti-a_X9BpioyNs',
    buttonText: 'Try FLUX1'
  },
  {
    id: 3,
    title: 'Real-time',
    subtitle: 'Real-time Collaboration',
    description: 'Work together seamlessly with real-time collaboration tools and enhance your team productivity with instant updates and live editing.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    buttonText: 'Get Started'
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <section className="py-6 sm:py-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative">
          
          <div className="relative h-[220px] sm:h-[280px] md:h-[360px] w-full overflow-hidden rounded-2xl mb-4">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <div 
                  className="h-full w-full bg-cover bg-center rounded-2xl relative"
                  style={{ 
                    backgroundImage: `url(${slides[currentSlide].image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent rounded-2xl"></div>
                  
                
                  <div className="absolute inset-0 flex items-center">
                    <div className="px-4 sm:px-8 text-white max-w-md">
                      <motion.div 
                        className="mb-4"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
                          {slides[currentSlide].title}
                        </h1>
                        <h2 className="text-sm sm:text-base text-gray-100">
                          {slides[currentSlide].subtitle}
                        </h2>
                      </motion.div>
                      
                      <motion.p 
                        className="mb-4 sm:mb-6 text-xs sm:text-sm text-gray-300 leading-relaxed"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {slides[currentSlide].description}
                      </motion.p>

                      {/* CTA on mobile: inline below text */}
                      <div className="md:hidden">
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.25 }}
                        >
                          <Button className="bg-black text-white px-4 py-2 text-sm font-medium rounded-lg">
                            {slides[currentSlide].buttonText}
                          </Button>
                        </motion.div>
                      </div>
                    </div>

                    {/* CTA on desktop: positioned right */}
                    <div className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <Button className="bg-black text-white px-5 py-2 text-sm font-medium rounded-lg">
                          {slides[currentSlide].buttonText}
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>


          <div className="flex items-center justify-between mt-2">
            
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-gray-800 w-6' : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}