"use client";

import { useState, useEffect } from "react";
import FollowingEyes from "./FollowingEye";
import Smile from "./Smile";
import Folder from "./Folder";

export default function Computer() {
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [isOff, setIsOff] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [startZoom, setStartZoom] = useState(false);
  const [showScreen, setShowScreen] = useState(false);
  const [showFolders, setShowFolders] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [showSecondMessage, setShowSecondMessage] = useState(false);
  const [folderClicked, setFolderClicked] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");

  const welcomeText = "Welcome to my space!\nClick anywhere to start!";
  const folderText = "Click on a folder";
  const exploreText = "Explore Collection";

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Typing animation for welcome message
  useEffect(() => {
    if (!isLoaded) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index <= welcomeText.length) {
        setDisplayedText(welcomeText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isLoaded]);

  // Typing animation for "Click on a folder"
  useEffect(() => {
    if (!showSecondMessage) return;

    setCurrentMessage("");
    let index = 0;
    const interval = setInterval(() => {
      if (index <= folderText.length) {
        setCurrentMessage(folderText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [showSecondMessage]);

  // Typing animation for "Explore Collection"
  useEffect(() => {
    if (!folderClicked) return;

    setCurrentMessage("");
    let index = 0;
    const interval = setInterval(() => {
      if (index <= exploreText.length) {
        setCurrentMessage(exploreText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [folderClicked]);

  useEffect(() => {
    if (!isOff) return;

    const timer = setTimeout(() => {
      setShowFolders(true);
      // Show second message after folders appear
      setTimeout(() => {
        setShowSecondMessage(true);
      }, 300);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isOff]);

  const handleClick = () => {
    if (isShuttingDown || isOff) return;

    setIsShuttingDown(true);

    setTimeout(() => setStartZoom(true), 800);
    setTimeout(() => {
      setShowScreen(true);
      setIsOff(true);
    }, 1600);
  };

  const handleFolderClick = () => {
    setFolderClicked(true);
  };

  const folders = [
    { label: "", imageSrc: "Aboutme.png" }
  ];

  // Determine if text is visible (for triangle fade-in)
  const isTextVisible = folderClicked 
    ? currentMessage.length > 0 
    : showSecondMessage 
    ? currentMessage.length > 0 
    : displayedText.length > 0;

  return (
    <div className="computer-wrapper" style={{ position: "relative" }}>
      <img
        src="/computer8k.webp"
        alt="Retro Computer"
        draggable={false}
        className={`computer-img ${startZoom ? "zoom-in" : ""}`}
      />

      {showScreen && (
        <div
          className="screen-container"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none"
          }}
        >
          <img
            src="/screen.webp"
            alt="Screen"
            className="screen-img"
            draggable={false}
          />
        </div>
      )}

      {!isOff && (
        <div
          className={`face-layer ${isShuttingDown ? "shutdown" : ""} ${
            isLoaded ? "turn-on" : ""
          }`}
          onClick={handleClick}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: isShuttingDown ? "none" : "auto",
            cursor: isShuttingDown ? "default" : "pointer"
          }}
        >
          <Smile />
          <FollowingEyes />
        </div>
      )}

      {isOff && showFolders && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0.95
          }}
        >
          {folders.map(folder => (
            <div
              key={folder.label}
              onClick={handleFolderClick}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer"
              }}
            >
              <Folder
                color="#e2c14b"
                size={0.7}
                className="custom-folder"
                imageSrc={folder.imageSrc}
              />
              <span
                style={{
                  color: "white",
                  fontSize: "18px",
                  fontFamily: "monospace"
                }}
              >
                {folder.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* 💬 Soufyane SPEECH BUBBLE */}
      <div
        className={`speech-bubble ${isShuttingDown ? "fade-out" : ""} ${showSecondMessage ? "fade-in" : ""} ${folderClicked ? "fade-in" : ""}`}
        style={{
          position: "fixed",
          bottom: "35%",
          right: "3%",
          background: "#9052bf",
          color: "white",
          padding: "10px 16px",
          borderRadius: "16px",
          fontFamily: "retropix",
          fontSize: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          zIndex: 6,
          pointerEvents: "none",
          opacity: folderClicked ? 1 : (showSecondMessage ? 1 : (isShuttingDown ? 0 : 1)),
          transition: "opacity 0.5s ease"
        }}
      >
        {folderClicked ? (
          currentMessage
        ) : showSecondMessage ? (
          currentMessage
        ) : (
          displayedText.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              {i === 0 && <br />}
            </span>
          ))
        )}
        {/* Triangle - only visible when text is visible */}
        <div
          style={{
            position: "absolute",
            bottom: "-10px",
            right: "20px",
            width: 0,
            height: 0,
            borderLeft: "10px solid transparent",
            borderRight: "10px solid transparent",
            borderTop: "10px solid #9052bf",
            opacity: isTextVisible ? 1 : 0,
            transition: "opacity 0.3s ease"
          }}
        />
      </div>

      {/* Soufyane */}
      <img
        src="/Soufyane.png"
        alt="Tobi"
        draggable={false}
        style={{
          position: "fixed",
          bottom: "0%",
          right: "5px",
          width: "5.8%",
          height: "auto",
          pointerEvents: "none",
          zIndex: 5
        }}
      />

      <style jsx>{`
        .computer-img {
          transition: transform 0.8s ease-in-out;
          transform-origin: center center;
          animation: slideUp 1s ease-out;
        }

        @keyframes slideUp {
          0% {
            transform: translateY(100vh);
          }
          100% {
            transform: translateY(0);
          }
        }

        .computer-img.zoom-in {
          transform: scale(1.8);
        }

        .screen-img {
          width: 178%;
          height: 178%;
          object-fit: contain;
          opacity: 0;
          animation: screenTurnOn 0.8s ease-out forwards;
        }

        @keyframes screenTurnOn {
          0% {
            opacity: 0;
            filter: brightness(0) contrast(0);
          }
          10% {
            opacity: 0.3;
            filter: brightness(5) contrast(2);
          }
          25% {
            opacity: 0.6;
            filter: brightness(0.3) contrast(0.5);
          }
          40% {
            opacity: 0.8;
            filter: brightness(3) contrast(1.5);
          }
          60% {
            opacity: 0.9;
            filter: brightness(0.7) contrast(1);
          }
          80% {
            opacity: 1;
            filter: brightness(1.3) contrast(1.1);
          }
          100% {
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
        }

        .face-layer {
          opacity: 0;
          transform: scale(0.8, 0.01) translateY(100vh);
          animation: slideUpFace 1s ease-out;
        }

        .face-layer.turn-on {
          animation: slideUpFace 1s ease-out,
            faceTurnOn 1.5s 0.3s ease-out forwards;
        }

        @keyframes slideUpFace {
          0% {
            transform: scale(0.8, 0.01) translateY(100vh);
          }
          100% {
            transform: scale(0.8, 0.01) translateY(0);
          }
        }

        @keyframes faceTurnOn {
          0% {
            opacity: 0;
            transform: scale(0.8, 0.01);
          }
          40% {
            opacity: 0.6;
            transform: scale(1, 0.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .face-layer.shutdown {
          animation: roboticShutdown 0.8s ease-out forwards;
        }

        @keyframes roboticShutdown {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          60% {
            opacity: 0.6;
            transform: scale(1, 0.05);
          }
          100% {
            opacity: 0;
            transform: scale(0.8, 0.01);
          }
        }

        .speech-bubble.fade-out {
          animation: fadeOut 0.5s ease-out forwards;
        }

        .speech-bubble.fade-in {
          animation: fadeIn 0.5s ease-in forwards;
        }

        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
