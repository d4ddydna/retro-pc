import { useState } from 'react';

export default function Gallery() {
  // Add your image paths here
  const images = [
    '/Art/yassineno.png',
    '/Art/1.png',
    '/Art/2.png',
    '/Art/3.png',
    '/Art/4.png',
    '/Art/5.png',
    '/Art/6.png',
    '/Art/7.png',
    '/Art/blgha.png',
    '/Art/character sheet .png',
    '/Art/command 1.png',
    '/Art/hamid.png',
    '/Art/ig.png',
    '/Art/Illustration (1).png',
    '/Art/Illustration.png',
    '/Art/IMG_20210817_021150.png',
    '/Art/IMG_20211205_232007.png',
    '/Art/IMG_20211216_171020.png',
    '/Art/IMG_20220224_125037.png',
    '/Art/IMG_20220320_235307.jpg',
    '/Art/jin_woo.png',
    '/Art/join.png',
    '/Art/kibil.png',
    '/Art/kuro character sheet.png',
    '/Art/KURO.png',
    '/Art/malfoy.png',
    '/Art/malsolob.png',
    '/Art/MKGOT.png',
    '/Art/new person same old mistakes.png',
    '/Art/page 2.png',
    '/Art/pannel.png',
    '/Art/pfp.png',
    '/Art/ra.png',
    '/Art/raven.png',
    '/Art/raventwaylA.png',
    '/Art/sad boy chap 1 page 2 out 2.png',
    '/Art/sad.png',
    '/Art/sad_boy_cha.png',
    '/Art/sad_boy_chap.png',
    '/Art/sad_boy_chap_2.jpg',
    '/Art/smash.png',
    '/Art/spfp.jpg',
    '/Art/ta mal solo.jpg',
    '/Art/thumbs.png',
    '/Art/tobias young.png',
    '/Art/tobias youngcol.png',
    '/Art/tobitobi.png',
    '/Art/tobitobishad.png',
    '/Art/yass.png',
    '/Art/yassari.jpg',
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