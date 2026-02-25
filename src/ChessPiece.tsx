import type { Piece } from './types';
import { PIECE_NAMES } from './types';
import './ChessPiece.css';

interface Props {
  piece: Piece;
  isSelected: boolean;
  onClick: () => void;
}

export function ChessPiece({ piece, isSelected, onClick }: Props) {
  const name = PIECE_NAMES[piece.color][piece.type];
  
  return (
    <div 
      className={`chess-piece ${piece.color} ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      {name}
    </div>
  );
}
