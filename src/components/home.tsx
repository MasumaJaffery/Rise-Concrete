import React, { useState, useEffect } from 'react';

interface HomeSectionProps {
  onCtaClick?: () => void;
}

const HomeSection: React.FC<HomeSectionProps> = ({ onCtaClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-yellow-50 to-gray-100 flex items-center justify-center relative overflow-hidden py-10">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(black_1px,transparent_1px)] [background-size:50px_50px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex flex-col lg:flex-row items-center justify-between transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          
          {/* Left Content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-16 lg:mb-0">
            {/* Badge */}
            <div className="mb-2 mt-8">
              <span className="inline-flex items-center bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide shadow-md">
                <span className="w-2 h-2 bg-black rounded-full mr-2 animate-pulse"></span>
                Trusted Concrete Specialists
              </span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-black mb-6 leading-tight">
              <span className="block">RISE</span>
              <span className="block text-yellow-600 bg-clip-text bg-gradient-to-r from-yellow-600 to-yellow-800">
                CONCRETE
              </span>
              <span className="block text-gray-800">CONSTRUCTION</span>
            </h1>
            
            {/* Description */}
            <p className="text-gray-700 text-lg lg:text-xl mb-10 max-w-2xl leading-relaxed font-medium">
              Professional concrete construction services that stand the test of time. From foundations to finished surfaces, we build with precision and passion.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-16">
              <button 
                onClick={onCtaClick}
                className="group bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                <span>Start Your Project</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="group border-2 border-gray-800 hover:bg-gray-800 hover:text-white text-gray-800 font-bold py-4 px-10 rounded-xl transition-all duration-300 flex items-center justify-center">
                <span>Our Portfolio</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Right Visual */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-200 transform hover:scale-105 transition-transform duration-500">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-8 text-center overflow-hidden">
                  {/* Concrete Construction Image */}
                  <div className="w-full h-64 bg-gray-200 rounded-xl mb-4 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                      alt="Concrete Construction"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">RISE CONCRETE</h3>
                  <p className="text-yellow-100">Building Your Vision</p>
                </div>
                
                {/* Card Footer */}
                <div className="mt-6 flex justify-between items-center">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                    <div className="w-3 h-3 rounded-full bg-black"></div>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">Licensed & Insured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default HomeSection;