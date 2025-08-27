'use client';

import { useState, useEffect } from 'react';
import { slidesData } from '@/data/slides';
import TitleSlide from '@/components/TitleSlide';
import ContentSlide from '@/components/ContentSlide';
import SlideNavigation from '@/components/SlideNavigation';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrevious = () => {
    setCurrentSlide(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide(prev => Math.min(slidesData.length - 1, prev + 1));
  };

  const handleHome = () => {
    setCurrentSlide(0);
  };

  // Navegação por teclado
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        handlePrevious();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'Home') {
        handleHome();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const currentSlideData = slidesData[currentSlide];

  return (
    <div className="min-h-screen">
      {currentSlideData.type === 'title' ? (
        <TitleSlide slide={currentSlideData} />
      ) : (
        <ContentSlide slide={currentSlideData} />
      )}
      
      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slidesData.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onHome={handleHome}
      />
    </div>
  );
}
