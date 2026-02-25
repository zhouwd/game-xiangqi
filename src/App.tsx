import { useState } from 'react';
import type { Board, Position, PieceColor } from './types';
import { createInitialBoard, isValidMove, makeMove, getValidMoves } from './gameLogic';
import { ChessBoard } from './ChessBoard';
import './App.css';

function App() {
  const [board, setBoard] = useState<Board>(createInitialBoard);
  const [selectedPos, setSelectedPos] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<PieceColor>('red');
  const [gameOver, setGameOver] = useState<string | null>(null);

  const handleCellClick = (pos: Position) => {
    if (gameOver) return;
    
    const clickedPiece = board[pos.row][pos.col];
    
    // 如果已选中棋子，尝试移动
    if (selectedPos) {
      const selectedPiece = board[selectedPos.row][selectedPos.col];
      
      // 点击自己的其他棋子，切换选中
      if (clickedPiece && clickedPiece.color === currentPlayer) {
        setSelectedPos(pos);
        setValidMoves(getValidMoves(board, pos));
        return;
      }
      
      // 尝试移动到目标位置
      if (selectedPiece && isValidMove(board, selectedPos, pos, selectedPiece)) {
        // 检查是否吃掉对方将/帅
        if (clickedPiece?.type === 'king') {
          setGameOver(currentPlayer === 'red' ? '红方胜利！' : '黑方胜利！');
        }
        
        const newBoard = makeMove(board, selectedPos, pos);
        setBoard(newBoard);
        setCurrentPlayer(currentPlayer === 'red' ? 'black' : 'red');
        setSelectedPos(null);
        setValidMoves([]);
        return;
      }
      
      // 点击无效位置，取消选中
      setSelectedPos(null);
      setValidMoves([]);
      return;
    }
    
    // 选中己方棋子
    if (clickedPiece && clickedPiece.color === currentPlayer) {
      setSelectedPos(pos);
      setValidMoves(getValidMoves(board, pos));
    }
  };

  const handleRestart = () => {
    setBoard(createInitialBoard());
    setSelectedPos(null);
    setValidMoves([]);
    setCurrentPlayer('red');
    setGameOver(null);
  };

  return (
    <div className="app">
      <h1>中国象棋</h1>
      <ChessBoard 
        board={board}
        selectedPos={selectedPos}
        validMoves={validMoves}
        currentPlayer={currentPlayer}
        onCellClick={handleCellClick}
      />
      {gameOver && (
        <div className="game-over">
          <div className="game-over-text">{gameOver}</div>
          <button onClick={handleRestart}>再来一局</button>
        </div>
      )}
      <button className="restart-btn" onClick={handleRestart}>重新开始</button>
    </div>
  );
}

export default App;
