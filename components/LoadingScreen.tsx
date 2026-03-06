import { useEffect, useState, useCallback } from 'react';

interface Position {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onEnter?: () => void;
}

export default function SnakeGame({ onEnter }: SnakeGameProps) {
  const gridSize = 10;
  const [snake, setSnake] = useState<Position[]>([{ x: 5, y: 5 }, { x: 4, y: 5 }]);
  const [food, setFood] = useState<Position>({ x: 7, y: 7 });
  const [direction, setDirection] = useState<Position>({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const getRandomPosition = (): Position => {
    return {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize)
    };
  };

  // Track actual page loading progress
  useEffect(() => {
    const updateProgress = () => {
      let actualProgress = 0;

      // Track actual browser loading state
      if (document.readyState === 'loading') {
        actualProgress = 25;
      } else if (document.readyState === 'interactive') {
        actualProgress = 60;
      } else if (document.readyState === 'complete') {
        actualProgress = 100;
      }

      setLoadingProgress(actualProgress);

      if (actualProgress === 100) {
        setTimeout(() => setIsLoaded(true), 300);
      } else {
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    document.addEventListener('readystatechange', updateProgress);
    window.addEventListener('load', updateProgress);

    return () => {
      document.removeEventListener('readystatechange', updateProgress);
      window.removeEventListener('load', updateProgress);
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

      // Slide along walls (change direction as if arrow key was pressed)
      if (newHead.x < 0) {
        // Hit left wall - slide down (as if down arrow pressed)
        newHead.x = 0;
        newDirection = { x: 0, y: 1 };
        newHead.y = head.y + newDirection.y;
      } else if (newHead.x >= gridSize) {
        // Hit right wall - slide up (as if up arrow pressed)
        newHead.x = gridSize - 1;
        newDirection = { x: 0, y: -1 };
        newHead.y = head.y + newDirection.y;
      }

      if (newHead.y < 0) {
        // Hit top wall - slide left (as if left arrow pressed)
        newHead.y = 0;
        newDirection = { x: -1, y: 0 };
        newHead.x = head.x + newDirection.x;
      } else if (newHead.y >= gridSize) {
        // Hit bottom wall - slide right (as if right arrow pressed)
        newHead.y = gridSize - 1;
        newDirection = { x: 1, y: 0 };
        newHead.x = head.x + newDirection.x;
      }

      // Update direction if it changed
      if (newDirection.x !== direction.x || newDirection.y !== direction.y) {
        setDirection(newDirection);
      }

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food is eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setFood(getRandomPosition());
        return newSnake; // Don't remove tail (grow)
      }

      newSnake.pop(); // Remove tail (don't grow)
      return newSnake;
    });
  }, [direction, food, gameOver, gridSize]);

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, 200); // Slower speed
    return () => clearInterval(gameInterval);
  }, [moveSnake]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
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

  const isCellSnake = (x: number, y: number) => {
    return snake.some(segment => segment.x === x && segment.y === y);
  };

  const isCellFood = (x: number, y: number) => {
    return food.x === x && food.y === y;
  };

  const resetGame = () => {
    setSnake([{ x: 5, y: 5 }, { x: 4, y: 5 }]);
    setDirection({ x: 1, y: 0 });
    setFood(getRandomPosition());
    setGameOver(false);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#070707',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px',
      zIndex: 9999
    }}>
      <div style={{
        color: '#00ff88',
        fontFamily: 'monospace',
        fontSize: '12px',
        letterSpacing: '2px',
        marginBottom: '10px',
        textAlign: 'center'
      }}>
       MINI LOADING GAME: 
       <br /> 
       <br /> 
       Use Arrow Keys or WASD to control the snake.
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize}, 12px)`,
        gridTemplateRows: `repeat(${gridSize}, 12px)`,
        gap: '2px'
      }}>
        {Array.from({ length: gridSize * gridSize }).map((_, index) => {
          const x = index % gridSize;
          const y = Math.floor(index / gridSize);
          const isSnake = isCellSnake(x, y);
          const isFood = isCellFood(x, y);

          return (
            <div
              key={index}
              style={{
                width: '12px',
                height: '12px',
                background: isSnake ? '#00ff88' : isFood ? '#8a1919' : '#021',
                boxShadow: isSnake ? '0 0 6px #00ff88' : 'none'
              }}
            />
          );
        })}
      </div>

      {gameOver && (
        <>
          <div style={{
            color: '#00ff88',
            fontFamily: 'monospace',
            fontSize: '14px',
            letterSpacing: '2px'
          }}>
            GAME OVER
          </div>
          <button
            onClick={resetGame}
            style={{
              padding: '10px 22px',
              background: 'transparent',
              color: '#00ff88',
              fontFamily: 'monospace',
              fontSize: '14px',
              border: '2px solid #00ff88',
              cursor: 'pointer',
              boxShadow: 'inset 0 0 0 2px black, 0 0 10px #00ff88'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#00ff88';
              e.currentTarget.style.color = 'black';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#00ff88';
            }}
          >
            RESTART
          </button>
        </>
      )}

      <div style={{
        color: '#00ff88',
        fontFamily: 'monospace',
        fontSize: '12px',
        letterSpacing: '2px'
      }}>
        Score: {snake.length - 1}
      </div>

      <div style={{
        color: '#00ff88',
        fontFamily: 'monospace',
        fontSize: '14px',
        letterSpacing: '2px',
        marginTop: '20px'
      }}>
        LOADING... {loadingProgress}%
      </div>

      {isLoaded && (
        <button
          onClick={onEnter}
          style={{
            padding: '10px 22px',
            background: 'transparent',
            color: '#00ff88',
            fontFamily: 'monospace',
            fontSize: '14px',
            border: '2px solid #00ff88',
            cursor: 'pointer',
            boxShadow: 'inset 0 0 0 2px black, 0 0 10px #00ff88',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#00ff88';
            e.currentTarget.style.color = 'black';
            e.currentTarget.style.boxShadow = 'inset 0 0 0 2px black, 0 0 20px #00ff88';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'rgb(0, 255, 136)';
            e.currentTarget.style.boxShadow = 'inset 0 0 0 2px black, 0 0 10px #00ff88';
          }}
        >
          PRESS TO PROCEED
        </button>
      )}
    </div>
  );
}