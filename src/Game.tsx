import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Board, Position, PieceColor } from './types';
import { createInitialBoard, isValidMove, makeMove, getValidMoves } from './gameLogic';
import { ChessBoard } from './ChessBoard';
import './Game.css';

export function Game() {
  const navigate = useNavigate();
  const [board, setBoard] = useState<Board>(createInitialBoard);
  const [selectedPos, setSelectedPos] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<PieceColor>('red');
  const [gameOver, setGameOver] = useState<string | null>(null);

  const handleCellClick = (pos: Position) => {
    if (gameOver) return;
    
    const clickedPiece = board[pos.row][pos.col];
    
    if (selectedPos) {
      const selectedPiece = board[selectedPos.row][selectedPos.col];
      
      if (clickedPiece && clickedPiece.color === currentPlayer) {
        setSelectedPos(pos);
        setValidMoves(getValidMoves(board, pos));
        return;
      }
      
      if (selectedPiece && isValidMove(board, selectedPos, pos, selectedPiece)) {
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
      
      setSelectedPos(null);
      setValidMoves([]);
      return;
    }
    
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

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="game">
      <div className="game-header">
        <button className="back-btn" onClick={handleBack}>← 返回大厅</button>
        <h1>中国象棋</h1>
        <div className="spacer" />
      </div>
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
