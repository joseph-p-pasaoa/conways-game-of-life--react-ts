import { describe, expect, it } from 'vitest';
import GameBoard from './GameBoard';

type Coordinates = [number, number];

const boardWith = (cells: Coordinates[]) => {
   const board = new GameBoard(0, 5, 5);
   cells.forEach((cell) => board.toggleCell(cell));
   return board;
};

const livingCells = (board: GameBoard) =>
   board.data.boolMatrix.flatMap((row, rowIndex) =>
      row.flatMap((isAlive, colIndex) => (isAlive ? [[rowIndex, colIndex]] : []))
   );

const nextGeneration = (cells: Coordinates[]) => {
   const board = boardWith(cells);
   board.advanceToNextBoardState();
   return livingCells(board);
};

describe('GameBoard', () => {
   it('starts as an empty 40 by 40 grid', () => {
      const board = new GameBoard();
      expect(board.data.boolMatrix).toHaveLength(40);
      expect(livingCells(board)).toEqual([]);
   });

   it('oscillates a blinker', () => {
      expect(nextGeneration([[2, 1], [2, 2], [2, 3]])).toEqual([[1, 2], [2, 2], [3, 2]]);
   });

   it('keeps a block still', () => {
      const block: Coordinates[] = [[1, 1], [1, 2], [2, 1], [2, 2]];
      expect(nextGeneration(block)).toEqual(block);
   });

   it('kills a lonely cell', () => {
      expect(nextGeneration([[2, 2]])).toEqual([]);
   });

   it('does not wrap neighbors around the edges', () => {
      expect(nextGeneration([[0, 0], [0, 4], [4, 0]])).toEqual([]);
   });
});
