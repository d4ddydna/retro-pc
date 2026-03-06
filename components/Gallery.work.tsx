import { useState, useEffect } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';

import './Folder.css';

const workImages = [
  '/Work/aaa.png',
  '/Work/aang.png',
  '/Work/alicentfireS.jpg',
  '/Work/and.png',
  '/Work/aragorn.png',
  '/Work/avatarre.png',
  '/Work/castle ranking.png',
  '/Work/Castle umbre night.png',
  '/Work/Castle umbre-day castle.png',
  '/Work/cave.png',
  '/Work/change.png',
  '/Work/chops2.png',
  '/Work/daemon.png',
  '/Work/distressed.png',
  '/Work/diversity.png',
  '/Work/DRAGON BAALLLL.png',
  '/Work/dragon1.png',
  '/Work/end card2.png',
  '/Work/endrick.jpg',
  '/Work/family photo.png',
  '/Work/father.png',
  '/Work/GOT ANIME.jpg',
  '/Work/greens vs blacks.png',
  '/Work/hanndwrestle1.png',
  '/Work/henry.png',
  '/Work/jamie v aragor.png',
  '/Work/jon snorr.png',
  '/Work/monty.png',
  '/Work/music of westeros.png',
  '/Work/nettle.png',
  '/Work/pado.png',
  '/Work/perhaps.png',
  '/Work/peter.png',
  '/Work/punch.png',
  '/Work/ranking cities.jpg',
  '/Work/Ranking seven.png',
  '/Work/Rewrite.png',
  '/Work/Skyrim.jpg',
  '/Work/STILL 1.png',
  '/Work/still2 2-2.png',
  '/Work/teacher.png',
  '/Work/thor.png',
  '/Work/vs_POSTER.png',
  '/Work/westeros vs essos.png',
  '/Work/Worst GOT game.png',
];

const Folder = ({ size = 1, imageSrc = '', label = '', className = '' }: { size?: number; imageSrc?: string; label?: string; className?: string }) => {
  const [showImage, setShowImage] = useState(false);

  const handleClick = () => {
    if (imageSrc) setShowImage(true);
  };

  const handleCloseImage = () => {
    setShowImage(false);
  };

  /* 🔹 Mount Splide ONLY when Work modal is open */
  useEffect(() => {
    if (!showImage || label !== 'Work') {
      return;
    }

    const splide = new Splide('.splide', {
      perPage: 3,
      rewind: true,
    });

    splide.mount();

    return () => {
      splide.destroy();
    };
  }, [showImage, label]);

  const scaleStyle = { transform: `scale(${size})` };

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5%' }}>
        <div style={scaleStyle} className={className} onClick={handleClick}>
          <div className="folder">
            <div className="folder__back">
              <div className="paper paper-1"></div>
              <div className="paper paper-2"></div>
              <div className="paper paper-3"></div>
              <div className="folder__front"></div>
            </div>
          </div>
        </div>
        {label && (
          <div
            style={{
              fontSize: '1.75vh',
              fontWeight: '500',
              color: 'white',
              textAlign: 'center',
              fontFamily: 'Retroprix, monospace',
            }}
          >
            {label}
          </div>
        )}
      </div>

      {showImage && (
        <div
          onClick={handleCloseImage}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '85vw',
              height: '85vh',
              backgroundImage: "url('Page.png')",
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              border: '3px solid #cfcfcf',
              boxShadow: '0 0 0 3px black',
              padding: '4%',
              fontFamily: 'Retroprix, monospace',
            }}
          >
            {label === 'Work' && (
              <div className="splide">
                <div className="splide__track">
                  <ul className="splide__list">
                    {workImages.map((src, i) => (
                      <li className="splide__slide" key={i}>
                        <img
                          src={src}
                          alt=""
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

const FolderGrid = () => {
  const leftFolder = { label: 'About me', imageSrc: 'Aboutme.png' };
  const rightFolders = [
    { label: 'Personal', imageSrc: 'Page.png' },
    { label: 'Work', imageSrc: 'Page.png' },
    { label: 'Animations', imageSrc: 'Page.png' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        gap: '30%',
        padding: '1%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Folder size={0.6} label={leftFolder.label} imageSrc={leftFolder.imageSrc} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '5%', marginLeft: '12vw' }}>
        {rightFolders.map((folder, index) => (
          <Folder key={index} size={0.6} label={folder.label} imageSrc={folder.imageSrc} />
        ))}
      </div>
    </div>
  );
};

export default FolderGrid;
