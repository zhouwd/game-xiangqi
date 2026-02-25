import type { Board, Piece, Position, PieceColor } from './types';

// 初始棋盘布局
export function createInitialBoard(): Board {
  const board: Board = Array(10).fill(null).map(() => Array(9).fill(null));
  
  // 黑方 (上方, row 0-4)
  board[0][0] = { type: 'rook', color: 'black' };
  board[0][1] = { type: 'horse', color: 'black' };
  board[0][2] = { type: 'elephant', color: 'black' };
  board[0][3] = { type: 'advisor', color: 'black' };
  board[0][4] = { type: 'king', color: 'black' };
  board[0][5] = { type: 'advisor', color: 'black' };
  board[0][6] = { type: 'elephant', color: 'black' };
  board[0][7] = { type: 'horse', color: 'black' };
  board[0][8] = { type: 'rook', color: 'black' };
  board[2][1] = { type: 'cannon', color: 'black' };
  board[2][7] = { type: 'cannon', color: 'black' };
  board[3][0] = { type: 'pawn', color: 'black' };
  board[3][2] = { type: 'pawn', color: 'black' };
  board[3][4] = { type: 'pawn', color: 'black' };
  board[3][6] = { type: 'pawn', color: 'black' };
  board[3][8] = { type: 'pawn', color: 'black' };

  // 红方 (下方, row 5-9)
  board[9][0] = { type: 'rook', color: 'red' };
  board[9][1] = { type: 'horse', color: 'red' };
  board[9][2] = { type: 'elephant', color: 'red' };
  board[9][3] = { type: 'advisor', color: 'red' };
  board[9][4] = { type: 'king', color: 'red' };
  board[9][5] = { type: 'advisor', color: 'red' };
  board[9][6] = { type: 'elephant', color: 'red' };
  board[9][7] = { type: 'horse', color: 'red' };
  board[9][8] = { type: 'rook', color: 'red' };
  board[7][1] = { type: 'cannon', color: 'red' };
  board[7][7] = { type: 'cannon', color: 'red' };
  board[6][0] = { type: 'pawn', color: 'red' };
  board[6][2] = { type: 'pawn', color: 'red' };
  board[6][4] = { type: 'pawn', color: 'red' };
  board[6][6] = { type: 'pawn', color: 'red' };
  board[6][8] = { type: 'pawn', color: 'red' };

  return board;
}

// 检查是否在九宫格内
function isInPalace(row: number, col: number, color: PieceColor): boolean {
  const colValid = col >= 3 && col <= 5;
  if (color === 'red') {
    return row >= 7 && row <= 9 && colValid;
  }
  return row >= 0 && row <= 2 && colValid;
}

// 检查是否在己方半场
function isInOwnHalf(row: number, color: PieceColor): boolean {
  return color === 'red' ? row >= 5 : row <= 4;
}

// 获取两点之间的棋子数量（不含端点）
function countPiecesBetween(board: Board, from: Position, to: Position): number {
  let count = 0;
  const rowDir = Math.sign(to.row - from.row);
  const colDir = Math.sign(to.col - from.col);
  let r = from.row + rowDir;
  let c = from.col + colDir;
  
  while (r !== to.row || c !== to.col) {
    if (board[r][c]) count++;
    r += rowDir;
    c += colDir;
  }
  return count;
}

// 验证移动是否合法
export function isValidMove(board: Board, from: Position, to: Position, piece: Piece): boolean {
  const target = board[to.row][to.col];
  
  // 不能吃自己的棋子
  if (target && target.color === piece.color) return false;
  
  const rowDiff = to.row - from.row;
  const colDiff = to.col - from.col;
  const absRowDiff = Math.abs(rowDiff);
  const absColDiff = Math.abs(colDiff);

  switch (piece.type) {
    case 'king':
      // 将帅只能在九宫格内移动，每次一格
      if (!isInPalace(to.row, to.col, piece.color)) return false;
      return (absRowDiff === 1 && absColDiff === 0) || (absRowDiff === 0 && absColDiff === 1);

    case 'advisor':
      // 士只能在九宫格内斜走一格
      if (!isInPalace(to.row, to.col, piece.color)) return false;
      return absRowDiff === 1 && absColDiff === 1;

    case 'elephant':
      // 相/象走田字，不能过河，不能被蹩脚
      if (!isInOwnHalf(to.row, piece.color)) return false;
      if (absRowDiff !== 2 || absColDiff !== 2) return false;
      // 检查象眼
      const eyeRow = from.row + rowDiff / 2;
      const eyeCol = from.col + colDiff / 2;
      return !board[eyeRow][eyeCol];

    case 'horse':
      // 马走日字，检查蹩脚
      if (absRowDiff === 2 && absColDiff === 1) {
        const legRow = from.row + rowDiff / 2;
        return !board[legRow][from.col];
      }
      if (absRowDiff === 1 && absColDiff === 2) {
        const legCol = from.col + colDiff / 2;
        return !board[from.row][legCol];
      }
      return false;

    case 'rook':
      // 车走直线
      if (rowDiff !== 0 && colDiff !== 0) return false;
      return countPiecesBetween(board, from, to) === 0;

    case 'cannon':
      // 炮走直线，吃子需要隔一个棋子
      if (rowDiff !== 0 && colDiff !== 0) return false;
      const piecesBetween = countPiecesBetween(board, from, to);
      if (target) {
        return piecesBetween === 1; // 吃子需要炮架
      }
      return piecesBetween === 0; // 移动不能有障碍

    case 'pawn':
      // 兵/卒：过河前只能前进，过河后可以左右
      const forward = piece.color === 'red' ? -1 : 1;
      if (isInOwnHalf(from.row, piece.color)) {
        // 未过河，只能前进一步
        return rowDiff === forward && colDiff === 0;
      } else {
        // 已过河，可以前进或左右
        return (rowDiff === forward && colDiff === 0) || 
               (rowDiff === 0 && absColDiff === 1);
      }
  }
}

// 执行移动
export function makeMove(board: Board, from: Position, to: Position): Board {
  const newBoard = board.map(row => [...row]);
  newBoard[to.row][to.col] = newBoard[from.row][from.col];
  newBoard[from.row][from.col] = null;
  return newBoard;
}

// 获取所有合法移动
export function getValidMoves(board: Board, from: Position): Position[] {
  const piece = board[from.row][from.col];
  if (!piece) return [];
  
  const moves: Position[] = [];
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 9; col++) {
      if (isValidMove(board, from, { row, col }, piece)) {
        moves.push({ row, col });
      }
    }
  }
  return moves;
}

// 检查将帅是否面对面
export function isKingsFacing(board: Board): boolean {
  let redKingPos: Position | null = null;
  let blackKingPos: Position | null = null;
  
  for (let row = 0; row < 10; row++) {
    for (let col = 3; col <= 5; col++) {
      const piece = board[row][col];
      if (piece?.type === 'king') {
        if (piece.color === 'red') redKingPos = { row, col };
        else blackKingPos = { row, col };
      }
    }
  }
  
  if (!redKingPos || !blackKingPos) return false;
  if (redKingPos.col !== blackKingPos.col) return false;
  
  return countPiecesBetween(board, redKingPos, blackKingPos) === 0;
}
