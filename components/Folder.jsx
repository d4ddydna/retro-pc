import { useState, useEffect, useCallback } from 'react';
import './Folder.css';

// ============= SNAKE GAME =============
const SnakeGame = ({ onClose }) => {
  const gridSize = 20;
  const [snake, setSnake] = useState([{ x: 5, y: 5 }, { x: 4, y: 5 }]);
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [food, setFood] = useState({ x: 10, y: 10 });
  const [gameOver, setGameOver] = useState(false);

  const getRandomPosition = useCallback(() => {
    return {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize)
    };
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      let newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y
      };

      let newDirection = { ...direction };

      if (newHead.x < 0) {
        newHead.x = 0;
        newDirection = { x: 0, y: 1 };
        newHead.y = head.y + newDirection.y;
      } else if (newHead.x >= gridSize) {
        newHead.x = gridSize - 1;
        newDirection = { x: 0, y: -1 };
        newHead.y = head.y + newDirection.y;
      }

      if (newHead.y < 0) {
        newHead.y = 0;
        newDirection = { x: -1, y: 0 };
        newHead.x = head.x + newDirection.x;
      } else if (newHead.y >= gridSize) {
        newHead.y = gridSize - 1;
        newDirection = { x: 1, y: 0 };
        newHead.x = head.x + newDirection.x;
      }

      if (newDirection.x !== direction.x || newDirection.y !== direction.y) {
        setDirection(newDirection);
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setFood(getRandomPosition());
        return newSnake;
      }

      newSnake.pop();
      return newSnake;
    });
  }, [direction, food, gameOver, getRandomPosition]);

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, 150);
    return () => clearInterval(gameInterval);
  }, [moveSnake]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      const key = e.key.toLowerCase();
      
      if ((key === 'arrowleft' || key === 'a') && direction.x === 0) {
        setDirection({ x: -1, y: 0 });
      } else if ((key === 'arrowright' || key === 'd') && direction.x === 0) {
        setDirection({ x: 1, y: 0 });
      } else if ((key === 'arrowup' || key === 'w') && direction.y === 0) {
        setDirection({ x: 0, y: -1 });
      } else if ((key === 'arrowdown' || key === 's') && direction.y === 0) {
        setDirection({ x: 0, y: 1 });
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  const resetGame = () => {
    setSnake([{ x: 5, y: 5 }, { x: 4, y: 5 }]);
    setDirection({ x: 1, y: 0 });
    setFood(getRandomPosition());
    setGameOver(false);
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
      backgroundColor: '#000'
    }}>
      <div style={{
        color: '#00ff88',
        fontFamily: 'monospace',
        fontSize: '16px',
        textAlign: 'center'
      }}>
        SNAKE GAME<br/>
        Use Arrow Keys or WASD<br/>
        Score: {snake.length - 2}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, 18px)`,
        gridTemplateRows: `repeat(${gridSize}, 18px)`,
        gap: '1px',
        border: '2px solid #00ff88'
      }}>
        {Array.from({ length: gridSize * gridSize }).map((_, index) => {
          const x = index % gridSize;
          const y = Math.floor(index / gridSize);
          const isSnake = snake.some(segment => segment.x === x && segment.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={index}
              style={{
                width: '18px',
                height: '18px',
                background: isSnake ? '#00ff88' : isFood ? '#ff0000' : '#111',
                boxShadow: isSnake ? '0 0 5px #00ff88' : 'none'
              }}
            />
          );
        })}
      </div>

      {gameOver && (
        <>
          <div style={{ color: '#00ff88', fontFamily: 'monospace', fontSize: '20px' }}>
            GAME OVER
          </div>
          <button
            onClick={resetGame}
            style={{
              padding: '10px 20px',
              background: '#00ff88',
              color: '#000',
              border: 'none',
              fontFamily: 'monospace',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            RESTART
          </button>
        </>
      )}
    </div>
  );
};

// ============= TETRIS GAME =============
const TetrisGame = ({ onClose }) => {
  const WIDTH = 10;
  const HEIGHT = 20;
  
  const SHAPES = [
    [[1,1,1,1]], // I
    [[1,1],[1,1]], // O
    [[1,1,1],[0,1,0]], // T
    [[1,1,1],[1,0,0]], // L
    [[1,1,1],[0,0,1]], // J
    [[1,1,0],[0,1,1]], // S
    [[0,1,1],[1,1,0]]  // Z
  ];

  const [board, setBoard] = useState(Array(HEIGHT).fill().map(() => Array(WIDTH).fill(0)));
  const [currentPiece, setCurrentPiece] = useState({ shape: SHAPES[0], x: 4, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const getRandomShape = () => SHAPES[Math.floor(Math.random() * SHAPES.length)];

  const checkCollision = (piece, x, y) => {
    for (let row = 0; row < piece.length; row++) {
      for (let col = 0; col < piece[row].length; col++) {
        if (piece[row][col]) {
          const newY = y + row;
          const newX = x + col;
          if (newY >= HEIGHT || newX < 0 || newX >= WIDTH || (newY >= 0 && board[newY][newX])) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const mergePiece = () => {
    const newBoard = board.map(row => [...row]);
    currentPiece.shape.forEach((row, rowIdx) => {
      row.forEach((cell, colIdx) => {
        if (cell && currentPiece.y + rowIdx >= 0) {
          newBoard[currentPiece.y + rowIdx][currentPiece.x + colIdx] = 1;
        }
      });
    });

    let linesCleared = 0;
    const filteredBoard = newBoard.filter(row => {
      if (row.every(cell => cell === 1)) {
        linesCleared++;
        return false;
      }
      return true;
    });

    while (filteredBoard.length < HEIGHT) {
      filteredBoard.unshift(Array(WIDTH).fill(0));
    }

    setScore(prev => prev + linesCleared * 100);
    setBoard(filteredBoard);

    const newShape = getRandomShape();
    if (checkCollision(newShape, 4, 0)) {
      setGameOver(true);
    } else {
      setCurrentPiece({ shape: newShape, x: 4, y: 0 });
    }
  };

  const movePiece = (dx, dy) => {
    if (!checkCollision(currentPiece.shape, currentPiece.x + dx, currentPiece.y + dy)) {
      setCurrentPiece(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
      return true;
    }
    return false;
  };

  const rotatePiece = () => {
    const rotated = currentPiece.shape[0].map((_, i) =>
      currentPiece.shape.map(row => row[i]).reverse()
    );
    if (!checkCollision(rotated, currentPiece.x, currentPiece.y)) {
      setCurrentPiece(prev => ({ ...prev, shape: rotated }));
    }
  };

  useEffect(() => {
    if (gameOver) return;

    const gameLoop = setInterval(() => {
      if (!movePiece(0, 1)) {
        mergePiece();
      }
    }, 500);

    return () => clearInterval(gameLoop);
  }, [currentPiece, board, gameOver]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameOver) return;
      
      switch(e.key) {
        case 'ArrowLeft':
        case 'a':
          movePiece(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
          movePiece(1, 0);
          break;
        case 'ArrowDown':
        case 's':
          movePiece(0, 1);
          break;
        case 'ArrowUp':
        case 'w':
        case ' ':
          rotatePiece();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPiece, gameOver]);

  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);
    
    currentPiece.shape.forEach((row, rowIdx) => {
      row.forEach((cell, colIdx) => {
        if (cell && currentPiece.y + rowIdx >= 0) {
          displayBoard[currentPiece.y + rowIdx][currentPiece.x + colIdx] = 2;
        }
      });
    });

    return displayBoard;
  };

  const resetGame = () => {
    setBoard(Array(HEIGHT).fill().map(() => Array(WIDTH).fill(0)));
    setCurrentPiece({ shape: getRandomShape(), x: 4, y: 0 });
    setGameOver(false);
    setScore(0);
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
      backgroundColor: '#1a1a2e'
    }}>
      <div style={{
        color: '#0ff',
        fontFamily: 'monospace',
        fontSize: '18px',
        textAlign: 'center'
      }}>
        TETRIS<br/>
        Arrow Keys / WASD - Space to Rotate<br/>
        Score: {score}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${WIDTH}, 24px)`,
        gridTemplateRows: `repeat(${HEIGHT}, 24px)`,
        gap: '1px',
        border: '3px solid #0ff',
        backgroundColor: '#000'
      }}>
        {renderBoard().map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${y}-${x}`}
              style={{
                width: '24px',
                height: '24px',
                backgroundColor: cell === 2 ? '#ff0' : cell === 1 ? '#0ff' : '#111',
                border: cell ? '1px solid rgba(255,255,255,0.1)' : 'none'
              }}
            />
          ))
        )}
      </div>

      {gameOver && (
        <>
          <div style={{ color: '#ff0', fontFamily: 'monospace', fontSize: '22px' }}>
            GAME OVER!
          </div>
          <button
            onClick={resetGame}
            style={{
              padding: '10px 20px',
              background: '#0ff',
              color: '#000',
              border: 'none',
              fontFamily: 'monospace',
              fontSize: '14px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            PLAY AGAIN
          </button>
        </>
      )}
    </div>
  );
};

// ============= MINESWEEPER GAME =============
const MinesweeperGame = ({ onClose }) => {
  const ROWS = 12;
  const COLS = 12;
  const MINES = 15;

  const [board, setBoard] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [flagged, setFlagged] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const initBoard = () => {
    const newBoard = Array(ROWS).fill().map(() => Array(COLS).fill(0));
    const newRevealed = Array(ROWS).fill().map(() => Array(COLS).fill(false));
    const newFlagged = Array(ROWS).fill().map(() => Array(COLS).fill(false));

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < MINES) {
      const row = Math.floor(Math.random() * ROWS);
      const col = Math.floor(Math.random() * COLS);
      if (newBoard[row][col] !== 'M') {
        newBoard[row][col] = 'M';
        minesPlaced++;
      }
    }

    // Calculate numbers
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (newBoard[r][c] !== 'M') {
          let count = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && newBoard[nr][nc] === 'M') {
                count++;
              }
            }
          }
          newBoard[r][c] = count;
        }
      }
    }

    setBoard(newBoard);
    setRevealed(newRevealed);
    setFlagged(newFlagged);
    setGameOver(false);
    setWon(false);
  };

  useEffect(() => {
    initBoard();
  }, []);

  const revealCell = (row, col) => {
    if (gameOver || revealed[row][col] || flagged[row][col]) return;

    const newRevealed = revealed.map(r => [...r]);
    
    if (board[row][col] === 'M') {
      newRevealed[row][col] = true;
      setRevealed(newRevealed);
      setGameOver(true);
      return;
    }

    const flood = (r, c) => {
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS || newRevealed[r][c]) return;
      
      newRevealed[r][c] = true;
      
      if (board[r][c] === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            flood(r + dr, c + dc);
          }
        }
      }
    };

    flood(row, col);
    setRevealed(newRevealed);

    // Check win
    let allRevealed = true;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (board[r][c] !== 'M' && !newRevealed[r][c]) {
          allRevealed = false;
        }
      }
    }
    if (allRevealed) {
      setWon(true);
      setGameOver(true);
    }
  };

  const toggleFlag = (e, row, col) => {
    e.preventDefault();
    if (gameOver || revealed[row][col]) return;
    
    const newFlagged = flagged.map(r => [...r]);
    newFlagged[row][col] = !newFlagged[row][col];
    setFlagged(newFlagged);
  };

  const getCellColor = (value) => {
    const colors = {
      1: '#0000ff',
      2: '#008000',
      3: '#ff0000',
      4: '#000080',
      5: '#800000',
      6: '#008080',
      7: '#000000',
      8: '#808080'
    };
    return colors[value] || '#000';
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px',
      backgroundColor: '#c0c0c0',
      padding: '20px'
    }}>
      <div style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: '18px',
        fontWeight: 'bold',
        textAlign: 'center'
      }}>
        MINESWEEPER<br/>
        <span style={{ fontSize: '12px' }}>Left click to reveal, Right click to flag</span>
      </div>

      <div style={{
        display: 'inline-grid',
        gridTemplateColumns: `repeat(${COLS}, 28px)`,
        gridTemplateRows: `repeat(${ROWS}, 28px)`,
        gap: '0px',
        border: '3px solid #808080'
      }}>
        {board.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              onClick={() => revealCell(r, c)}
              onContextMenu={(e) => toggleFlag(e, r, c)}
              style={{
                width: '28px',
                height: '28px',
                border: revealed[r][c] ? '1px solid #808080' : '2px outset #fff',
                backgroundColor: revealed[r][c] ? '#c0c0c0' : '#d0d0d0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Arial, sans-serif',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                userSelect: 'none'
              }}
            >
              {flagged[r][c] && !revealed[r][c] ? '🚩' :
               revealed[r][c] && cell === 'M' ? '💣' :
               revealed[r][c] && cell > 0 ? 
                 <span style={{ color: getCellColor(cell) }}>{cell}</span> : 
               ''}
            </div>
          ))
        )}
      </div>

      {gameOver && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div style={{
            fontSize: '22px',
            fontWeight: 'bold',
            color: won ? '#008000' : '#ff0000'
          }}>
            {won ? 'YOU WON!' : 'GAME OVER!'}
          </div>
          <button
            onClick={initBoard}
            style={{
              padding: '8px 20px',
              background: '#c0c0c0',
              border: '2px outset #fff',
              fontFamily: 'Arial, sans-serif',
              fontSize: '14px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            NEW GAME
          </button>
        </div>
      )}
    </div>
  );
};

// ============= MAIN FOLDER COMPONENT =============
const Folder = ({ size = 1, imageSrc, label, className = '', workImages = [], artImages = [], animationVideos = [], isAboutMe = false, isGames = false }) => {
  const [showImage, setShowImage] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [selectedGame, setSelectedGame] = useState(null);

  const aboutMeText = `Hello! Nice to meet you. I'm a student, artist and animator from Morocco, born and raised in Casablanca. I'm 21, turning 22 this year. I like to believe that I am a jack of all trades, master of some. I speak English, Arabic, and Chinese. 你好費恩什特 I love to draw and game :3. I am the most awesomest person and I have a loving wife who made this for me :D

Don't forget to check out the rest of the folders ;>`;

  useEffect(() => {
    if (isAboutMe && showImage) {
      setDisplayedText('');
      setCurrentCharIndex(0);
    }
  }, [showImage, isAboutMe]);

  useEffect(() => {
    if (!isAboutMe || !showImage) return;

    if (currentCharIndex < aboutMeText.length) {
      const getTypingSpeed = () => {
        const char = aboutMeText[currentCharIndex];
        if (char === '.' || char === '!' || char === '?') return 300;
        if (char === ',') return 100;
        if (char === ' ') return 40;
        if (char === '\n') return 200;
        return Math.random() * 40 + 30;
      };

      const timeout = setTimeout(() => {
        setDisplayedText(aboutMeText.slice(0, currentCharIndex + 1));
        setCurrentCharIndex(currentCharIndex + 1);
      }, getTypingSpeed());

      return () => clearTimeout(timeout);
    }
  }, [currentCharIndex, showImage, isAboutMe, aboutMeText]);

  const handleClick = () => {
    if (imageSrc || workImages.length > 0 || artImages.length > 0 || animationVideos.length > 0 || isAboutMe || isGames) {
      setShowImage(true);
      setCurrentImageIndex(0);
      setSelectedGame(null);
    }
  };

  const handleCloseImage = () => {
    setShowImage(false);
    setDisplayedText('');
    setCurrentCharIndex(0);
    setSelectedGame(null);
  };

  const handlePrevImage = () => {
    const totalItems = workImages.length || artImages.length || animationVideos.length;
    setCurrentImageIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const handleNextImage = () => {
    const totalItems = workImages.length || artImages.length || animationVideos.length;
    setCurrentImageIndex((prev) => (prev + 1) % totalItems);
  };

  const scaleStyle = {
    transform: `scale(${size})`
  };

  const currentItems = workImages.length > 0 ? workImages : artImages.length > 0 ? artImages : animationVideos;
  const isVideo = animationVideos.length > 0;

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
          <div className="folder-label">
            {label}
          </div>
        )}
      </div>

      {/* GAMES WINDOW */}
      {showImage && isGames && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={selectedGame ? null : handleCloseImage}
        >
          <div
            style={{
              position: 'relative',
              width: '85vw',
              height: '85vh',
              backgroundColor: '#c0c0c0',
              border: '3px outset #dfdfdf',
              boxShadow: '2px 2px 10px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title bar */}
            <div style={{
              backgroundColor: '#000080',
              background: 'linear-gradient(to right, #000080, #1084d0)',
              color: 'white',
              padding: '3px 5px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '13px',
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #fff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '16px' }}>🎮</span>
                <span>Games</span>
              </div>
              <div style={{ display: 'flex', gap: '2px' }}>
                <button style={{
                  background: '#c0c0c0',
                  border: '1px outset #fff',
                  width: '16px',
                  height: '14px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  padding: 0,
                  cursor: 'pointer'
                }}>_</button>
                <button style={{
                  background: '#c0c0c0',
                  border: '1px outset #fff',
                  width: '16px',
                  height: '14px',
                  fontSize: '9px',
                  fontWeight: 'bold',
                  padding: 0,
                  cursor: 'pointer'
                }}>□</button>
                <button
                  onClick={handleCloseImage}
                  style={{
                    background: '#c0c0c0',
                    border: '1px outset #fff',
                    width: '16px',
                    height: '14px',
                    fontSize: '13px',
                    fontWeight: 'normal',
                    fontFamily: 'Arial, sans-serif',
                    padding: 0,
                    cursor: 'pointer',
                    lineHeight: '12px',
                    color: '#000'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Menu bar */}
            <div style={{
              backgroundColor: '#c0c0c0',
              borderBottom: '1px solid #808080',
              padding: '2px 4px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '11px',
              display: 'flex',
              gap: '8px'
            }}>
              <span><span style={{ textDecoration: 'underline' }}>F</span>ile</span>
              <span><span style={{ textDecoration: 'underline' }}>E</span>dit</span>
              <span><span style={{ textDecoration: 'underline' }}>V</span>iew</span>
              <span><span style={{ textDecoration: 'underline' }}>H</span>elp</span>
            </div>

            {/* Content area */}
            <div style={{
              flex: 1,
              position: 'relative',
              backgroundColor: '#fff',
              border: '2px inset #dfdfdf',
              margin: '2px',
              overflow: 'hidden'
            }}>
              {selectedGame ? (
                <div style={{ width: '100%', height: '100%' }}>
                  <button
                    onClick={() => setSelectedGame(null)}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      zIndex: 10,
                      padding: '5px 15px',
                      background: '#c0c0c0',
                      border: '2px outset #fff',
                      cursor: 'pointer',
                      fontFamily: 'Arial',
                      fontSize: '12px'
                    }}
                  >
                    ← Back
                  </button>
                  {selectedGame === 'snake' && <SnakeGame />}
                  {selectedGame === 'tetris' && <TetrisGame />}
                  {selectedGame === 'minesweeper' && <MinesweeperGame />}
                </div>
              ) : (
                <div style={{
                  padding: '40px',
                  display: 'flex',
                  gap: '40px',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}>
                  {/* Snake Icon */}
                  <div
                    onClick={() => setSelectedGame('snake')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      cursor: 'pointer',
                      gap: '10px'
                    }}
                  >
                    <div style={{
                      width: '100px',
                      height: '100px',
                      background: '#000',
                      border: '2px outset #808080',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '60px'
                    }}>
                      🐍
                    </div>
                    <span style={{ fontFamily: 'Arial', fontSize: '14px' }}>Snake</span>
                  </div>

                  {/* Tetris Icon */}
                  <div
                    onClick={() => setSelectedGame('tetris')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      cursor: 'pointer',
                      gap: '10px'
                    }}
                  >
                    <div style={{
                      width: '100px',
                      height: '100px',
                      background: '#1a1a2e',
                      border: '2px outset #808080',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '60px'
                    }}>
                      🟦
                    </div>
                    <span style={{ fontFamily: 'Arial', fontSize: '14px' }}>Tetris</span>
                  </div>

                  {/* Minesweeper Icon */}
                  <div
                    onClick={() => setSelectedGame('minesweeper')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      cursor: 'pointer',
                      gap: '10px'
                    }}
                  >
                    <div style={{
                      width: '100px',
                      height: '100px',
                      background: '#c0c0c0',
                      border: '2px outset #808080',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '60px'
                    }}>
                      💣
                    </div>
                    <span style={{ fontFamily: 'Arial', fontSize: '14px' }}>Minesweeper</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ABOUT ME WINDOW - Rest of component stays the same */}
      {showImage && isAboutMe && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={handleCloseImage}
        >
          <div
            style={{
              position: 'relative',
              width: '85vw',
              height: '85vh',
              backgroundColor: '#c0c0c0',
              border: '3px outset #dfdfdf',
              boxShadow: '2px 2px 10px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              backgroundColor: '#000080',
              background: 'linear-gradient(to right, #000080, #1084d0)',
              color: 'white',
              padding: '3px 5px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '13px',
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #fff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '16px' }}>📝</span>
                <span>Notes</span>
              </div>
              <div style={{ display: 'flex', gap: '2px' }}>
                <button style={{
                  background: '#c0c0c0',
                  border: '1px outset #fff',
                  width: '16px',
                  height: '14px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  padding: 0,
                  cursor: 'pointer'
                }}>_</button>
                <button style={{
                  background: '#c0c0c0',
                  border: '1px outset #fff',
                  width: '16px',
                  height: '14px',
                  fontSize: '9px',
                  fontWeight: 'bold',
                  padding: 0,
                  cursor: 'pointer'
                }}>□</button>
                <button
                  onClick={handleCloseImage}
                  style={{
                    background: '#c0c0c0',
                    border: '1px outset #fff',
                    width: '16px',
                    height: '14px',
                    fontSize: '13px',
                    fontWeight: 'normal',
                    fontFamily: 'Arial, sans-serif',
                    padding: 0,
                    cursor: 'pointer',
                    lineHeight: '12px',
                    color: '#000'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            <div style={{
              backgroundColor: '#c0c0c0',
              borderBottom: '1px solid #808080',
              padding: '2px 4px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '11px',
              display: 'flex',
              gap: '8px'
            }}>
              <span><span style={{ textDecoration: 'underline' }}>F</span>ile</span>
              <span><span style={{ textDecoration: 'underline' }}>E</span>dit</span>
              <span><span style={{ textDecoration: 'underline' }}>S</span>earch</span>
              <span><span style={{ textDecoration: 'underline' }}>H</span>elp</span>
            </div>

            <div style={{
              flex: 1,
              position: 'relative',
              backgroundColor: '#fff',
              border: '2px inset #dfdfdf',
              margin: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '40px 60px',
                fontFamily: 'Retropix, "Press Start 2P", "VT323", monospace',
                fontSize: '32px',
                lineHeight: '1.8',
                textAlign: 'center',
                color: '#000',
                overflowY: 'auto',
                height: '100%',
                whiteSpace: 'pre-wrap'
              }}>
                {displayedText}
                {currentCharIndex < aboutMeText.length && (
                  <span style={{ 
                    animation: 'blink 0.7s infinite',
                    marginLeft: '2px',
                    width: '30px',
                    height: '1em',
                    backgroundColor: '#000'
                  }}>|</span>
                )}
              </div>

              <div style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '16px',
                height: '100%',
                background: '#c0c0c0',
                borderLeft: '1px solid #808080'
              }}>
                <div style={{
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>▲</div>
                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  height: '16px',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>▼</div>
              </div>

              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                height: '16px',
                width: 'calc(100% - 16px)',
                background: '#c0c0c0',
                borderTop: '1px solid #808080',
                display: 'flex'
              }}>
                <div style={{
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  width: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>◄</div>
                <div style={{ flex: 1 }}></div>
                <div style={{
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  width: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>►</div>
              </div>
            </div>
          </div>
          <style>{`
            @keyframes blink {
              0%, 50% { opacity: 1; }
              51%, 100% { opacity: 0; }
            }
          `}</style>
        </div>
      )}

      {/* IMAGE/VIDEO GALLERY WINDOWS */}
      {showImage && currentItems.length > 0 && !isAboutMe && !isGames && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={handleCloseImage}
        >
          <div
            style={{
              position: 'relative',
              width: '85vw',
              height: '85vh',
              backgroundColor: '#c0c0c0',
              border: '3px outset #dfdfdf',
              boxShadow: '2px 2px 10px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              backgroundColor: '#000080',
              background: 'linear-gradient(to right, #000080, #1084d0)',
              color: 'white',
              padding: '3px 5px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '13px',
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #fff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '16px' }}>📁</span>
                <span>File Explorer</span>
              </div>
              <div style={{ display: 'flex', gap: '2px' }}>
                <button style={{
                  background: '#c0c0c0',
                  border: '1px outset #fff',
                  width: '16px',
                  height: '14px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  padding: 0,
                  cursor: 'pointer'
                }}>_</button>
                <button style={{
                  background: '#c0c0c0',
                  border: '1px outset #fff',
                  width: '16px',
                  height: '14px',
                  fontSize: '9px',
                  fontWeight: 'bold',
                  padding: 0,
                  cursor: 'pointer'
                }}>□</button>
                <button
                  onClick={handleCloseImage}
                  style={{
                    background: '#c0c0c0',
                    border: '1px outset #fff',
                    width: '16px',
                    height: '14px',
                    fontSize: '13px',
                    fontWeight: 'normal',
                    fontFamily: 'Arial, sans-serif',
                    padding: 0,
                    cursor: 'pointer',
                    lineHeight: '12px',
                    color: '#000'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            <div style={{
              backgroundColor: '#c0c0c0',
              borderBottom: '1px solid #808080',
              padding: '2px 4px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '11px',
              display: 'flex',
              gap: '8px'
            }}>
              <span><span style={{ textDecoration: 'underline' }}>F</span>ile</span>
              <span><span style={{ textDecoration: 'underline' }}>E</span>dit</span>
              <span><span style={{ textDecoration: 'underline' }}>S</span>earch</span>
              <span><span style={{ textDecoration: 'underline' }}>H</span>elp</span>
            </div>

            <div style={{
              flex: 1,
              position: 'relative',
              backgroundColor: '#fff',
              border: '2px inset #dfdfdf',
              margin: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'relative',
                zIndex: 2,
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {isVideo ? (
                  <video
                    key={currentItems[currentImageIndex]}
                    controls
                    autoPlay
                    style={{
                      maxWidth: '90%',
                      maxHeight: '90%',
                      objectFit: 'contain',
                      boxShadow: '0 0 10px rgba(0,0,0,0.3)'
                    }}
                  >
                    <source src={currentItems[currentImageIndex]} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img
                    src={currentItems[currentImageIndex]}
                    alt={`${label} ${currentImageIndex + 1}`}
                    style={{
                      maxWidth: '90%',
                      maxHeight: '90%',
                      objectFit: 'contain',
                      boxShadow: '0 0 10px rgba(0,0,0,0.3)'
                    }}
                  />
                )}

                <button
                  onClick={handlePrevImage}
                  style={{
                    position: 'absolute',
                    left: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: '#c0c0c0',
                    border: '2px outset #dfdfdf',
                    width: '35px',
                    height: '35px',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    fontFamily: 'Arial'
                  }}
                >
                  ◄
                </button>

                <button
                  onClick={handleNextImage}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: '#c0c0c0',
                    border: '2px outset #dfdfdf',
                    width: '35px',
                    height: '35px',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    fontFamily: 'Arial'
                  }}
                >
                  ►
                </button>

                <div style={{
                  position: 'absolute',
                  bottom: '15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#c0c0c0',
                  border: '2px inset #dfdfdf',
                  padding: '4px 12px',
                  fontFamily: 'Arial, sans-serif',
                  fontSize: '11px'
                }}>
                  {currentImageIndex + 1} / {currentItems.length}
                </div>
              </div>

              <div style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '16px',
                height: '100%',
                background: '#c0c0c0',
                borderLeft: '1px solid #808080'
              }}>
                <div style={{
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>▲</div>
                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  height: '16px',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>▼</div>
              </div>

              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                height: '16px',
                width: 'calc(100% - 16px)',
                background: '#c0c0c0',
                borderTop: '1px solid #808080',
                display: 'flex'
              }}>
                <div style={{
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  width: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>◄</div>
                <div style={{ flex: 1 }}></div>
                <div style={{
                  background: '#c0c0c0',
                  border: '1px outset #dfdfdf',
                  width: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>►</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SINGLE IMAGE WINDOW */}
      {showImage && currentItems.length === 0 && !isAboutMe && !isGames && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
          onClick={handleCloseImage}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '90%',
              maxHeight: '90%'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={imageSrc}
              alt={label}
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                objectFit: 'contain',
                display: 'block'
              }}
            />
            <button
              onClick={handleCloseImage}
              style={{
                position: 'absolute',
                top: '1%',
                right: '1%',
                background: 'transparent',
                color: 'transparent',
                border: 'none',
                borderRadius: '50%',
                width: '4vh',
                height: '4vh',
                cursor: 'pointer',
                fontSize: '2.5vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold'
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// ============= FOLDER GRID =============
const FolderGrid = () => {
  const leftFolder = { label: 'About me', imageSrc: 'Aboutme.png', isAboutMe: true };
  const gamesFolder = { label: 'Games', isGames: true };

  const workImages = [
    '/Work/cave.png',
    '/Work/aaa.png',
    '/Work/still2 2-2.png',
    '/Work/vs_POSTER.png',
    '/Work/Castle umbre night.png',
    '/Work/Castle umbre-day castle.png',
    '/Work/and.png',
    '/Work/dragon1.png',
    '/Work/aragorn.png',
    '/Work/GOT ANIME.jpg',
    '/Work/Skyrim.jpg',
    '/Work/endrick.jpg',
    '/Work/Ranking seven.png',
    '/Work/avatarre.png',
   '/Work/westeros vs essos.png',
    '/Work/STILL 1.png',
    '/Work/Rewrite.png',
     '/Work/diversity.png',
    '/Work/alicentfireS.jpg',
    '/Work/DRAGON BAALLLL.png',
    '/Work/castle ranking.png',
    '/Work/aang.png',
    '/Work/change.png',
    '/Work/chops2.png',
    '/Work/daemon.png',
    '/Work/distressed.png',
    '/Work/end card2.png',
    '/Work/family photo.png',
    '/Work/father.png',
    '/Work/greens vs blacks.png',
    '/Work/hanndwrestle1.png',
    '/Work/henry.png',
    '/Work/jamie v aragor.png',
    '/Work/jon snorr.png',
    '/Work/monty.png',
    '/Work/nettle.png',
    '/Work/pado.png',
    '/Work/perhaps.png',
    '/Work/punch.png',
    '/Work/ranking cities.jpg',
    '/Work/teacher.png',
    '/Work/thor.png',
    '/Work/Worst GOT game.png'
  ];

  const artImages = [
    '/Art/character sheet .png',
    '/Art/blgha.png',
    '/Art/IMG_20211216_171020.png',
    '/Art/hamid.png',
    '/Art/ig.png',
     '/Art/raventwaylA.png',
    '/Art/IMG_20220320_235307.jpg',
     '/Art/page 2.png',
      '/Art/command 1.png',
     '/Art/tobias young.png',
    '/Art/tobias youngcol.png',
    '/Art/tobitobi.png',
    '/Art/tobitobishad.png',
    '/Art/malsolob.png',
    '/Art/ta mal solo.jpg',
    '/Art/kibil.png',
    '/Art/new person same old mistakes.png',
     '/Art/yassineno.png',
     '/Art/yass.png',
    '/Art/yassari.jpg',
    '/Art/ra.png',
    '/Art/sad.png',
    '/Art/sad_boy_cha.png',
    '/Art/sad_boy_chap.png',
    '/Art/sad_boy_chap_2.jpg',
    '/Art/smash.png',
    '/Art/spfp.jpg',
    '/Art/thumbs.png',
     '/Art/malfoy.png',
     '/Art/jin_woo.png',
       '/Art/IMG_20210817_021150.png',
    '/Art/IMG_20211205_232007.png',
    '/Art/join.png',
    '/Art/kuro character sheet.png',
    '/Art/KURO.png',
    '/Art/Illustration (1).png',
     '/Art/raven.png',
    '/Art/1.png',
    '/Art/2.png',
    '/Art/3.png',
    '/Art/4.png',
    '/Art/5.png',
    '/Art/6.png',
    '/Art/7.png',
  ];

  const animationVideos = [
    '/Animations/cell.mov',
    '/Animations/latest.mp4',
    '/Animations/wall.mp4',
    '/Animations/NUH UH.mp4',
    '/Animations/part 1.mp4',
    '/Animations/punch.mp4',
    '/Animations/swipe1.mp4',
    '/Animations/Untitled.mp4',
    '/Animations/fak off.mp4'
  ];

  const rightFolders = [
    { label: 'Personal', imageSrc: 'Page.png', artImages: artImages },
    { label: 'Work', imageSrc: 'Page.png', workImages: workImages },
    { label: 'Animations', imageSrc: 'Page.png', animationVideos: animationVideos }
  ];

  return (
    <div
      style={{
        display: 'flex',
        gap: '30%',
        padding: '1%',
        width: '100%',
        maxWidth: '100%',
        margin: '0 auto',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '-10vh'
      }}
    >
      <div style={{ marginLeft: '-2vw' }}></div>
      
      {/* Left column - About Me and Games */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '5%'
      }}>
        <Folder size={0.6} label={leftFolder.label} imageSrc={leftFolder.imageSrc} isAboutMe={leftFolder.isAboutMe} />
        <Folder size={0.6} label={gamesFolder.label} isGames={gamesFolder.isGames} />
      </div>

      {/* Right column - Personal, Work, Animations */}
      <div
        style={{
          display: 'flex',
          marginTop: '-2vh',
          flexDirection: 'column',
          gap: '5%',
          marginLeft: '12vw'
        }}
      >
        {rightFolders.map((folder, index) => (
          <Folder
            key={index}
            size={0.6}
            label={folder.label}
            imageSrc={folder.imageSrc}
            workImages={folder.workImages || []}
            artImages={folder.artImages || []}
            animationVideos={folder.animationVideos || []}
          />
        ))}
      </div>
    </div>
  );
};

export default FolderGrid;