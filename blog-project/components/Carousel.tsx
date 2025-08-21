

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function CarouselHero() {
  return (
    <div className="border-r-4 border-l-4 w-full h-[600px] ml-0 mr-0 mt-[-10px] bg-gradient-to-r from-blue-600 to-purple-700 text-white flex items-center">
      <Carousel className="w-full relative">
        <CarouselContent>
          
          <CarouselItem key="slide-1" className="flex justify-center items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to TechBlog</h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto font-bold">
                Discover the latest insights in web development, programming, and technology trends
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-8 py-3 text-xl rounded-lg font-bold hover:bg-gray-100 transition-colors">
                  Start Reading
                </button>
                <button className="border-2 border-white text-white text-xl px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </CarouselItem>

          
          <CarouselItem key="slide-2" className="flex justify-center items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Stay Ahead with Daily Dev Tips</h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto font-bold">
                Get actionable programming tips and tools directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-8 py-3 text-xl rounded-lg font-bold hover:bg-gray-100 transition-colors">
                  Start Reading
                </button>
                <button className="border-2 border-white text-white text-xl px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </CarouselItem>

          
          <CarouselItem key="slide-3" className="flex justify-center items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Explore Interviews & Case Studies</h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto font-bold">
                Learn from real-world dev stories, tech stacks, and lessons learned.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-8 py-3 text-xl rounded-lg font-bold hover:bg-gray-100 transition-colors">
                  Start Reading
                </button>
                <button className="border-2 border-white text-white text-xl px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </CarouselItem>
        </CarouselContent>

        
        <CarouselPrevious className="absolute bg-transparent left-4 top-1/2 transform -translate-y-1/2 z-10" />
        <CarouselNext className="absolute bg-transparent right-4 top-1/2 transform -translate-y-1/2 z-10" />
      </Carousel>
    </div>
  );
}
