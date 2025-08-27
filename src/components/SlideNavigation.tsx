'use client';

import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onHome: () => void;
}

const SlideNavigation = ({ currentSlide, totalSlides, onPrevious, onNext, onHome }: SlideNavigationProps) => {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-gray-300 flex items-center gap-4 z-50">
      <button
        onClick={onHome}
        className="rounded-full p-2 hover:bg-gray-100 transition-colors"
        title="Ir para o início"
      >
        <Home className="h-4 w-4 text-gray-700" />
      </button>
      
      <button
        onClick={onPrevious}
        disabled={currentSlide === 0}
        className="rounded-full p-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Slide anterior"
      >
        <ChevronLeft className="h-4 w-4 text-gray-700" />
      </button>
      
      <span className="text-sm font-medium text-gray-600 min-w-[60px] text-center">
        {currentSlide + 1} / {totalSlides}
      </span>
      
      <button
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className="rounded-full p-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Próximo slide"
      >
        <ChevronRight className="h-4 w-4 text-gray-700" />
      </button>
    </div>
  );
};

export default SlideNavigation;

