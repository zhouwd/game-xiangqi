import type { Board, Position, PieceColor } from './types';
import { ChessPiece } from './ChessPiece';
import './ChessBoard.css';

interface Props {
  board: Board;
  selectedPos: Position | null;
  validMoves: Position[];
  currentPlayer: PieceColor;
  onCellClick: (pos: Position) => void;
}

export function ChessBoard({ board, selectedPos, validMoves, currentPlayer, onCellClick }: Props) {
  const isValidMove = (row: number, col: number) => 
    validMoves.some(m => m.row === row && m.col === col);
  
  const isSelected = (row: number, col: number) =>
    selectedPos?.row === row && selectedPos?.col === col;

  return (
    <div className="board-container">
      <div className="turn-indicator">
        当前回合: <span className={currentPlayer}>{currentPlayer === 'red' ? '红方' : '黑方'}</span>
      </div>
      <div className="chess-board">
        {/* 楚河汉界 */}
        <div className="river">
          <span>楚 河</span>
          <span>漢 界</span>
        </div>
        
        {/* 棋盘格子 */}
        {board.map((row, rowIdx) => (
          <div key={rowIdx} className="board-row">
            {row.map((piece, colIdx) => (
              <div 
                key={colIdx} 
                className={`board-cell ${isValidMove(rowIdx, colIdx) ? 'valid-move' : ''}`}
                onClick={() => onCellClick({ row: rowIdx, col: colIdx })}
              >
                {piece && (
                  <ChessPiece 
                    piece={piece}
                    isSelected={isSelected(rowIdx, colIdx)}
                    onClick={() => onCellClick({ row: rowIdx, col: colIdx })}
                  />
                )}
                {isValidMove(rowIdx, colIdx) && !piece && (
                  <div className="move-hint" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
