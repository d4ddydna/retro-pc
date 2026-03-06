import { useState } from 'react';

export default function Gallery() {
  // Add your image paths here
  const images = [
    '/Animations/cell.mov',
    '/Animations/clouud.mp4',
    '/Animations/latest.mp4',
    '/Animations/NUH UH.mp4',
    '/Animations/part 1.mp4',
    '/Animations/punch.mp4',
    '/Animations/swipe1.mp4',
    '/Animations/Untitled.mp4',
    '/Animations/wall.mp4'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="flex items-center gap-4">
        <button
          onClick={goToPrevious}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          PREV
        </button>

        <img
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-2xl max-h-96 object-contain"
        />

        <button
          onClick={goToNext}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          NEXT
        </button>
      </div>
    </div>
  );
}