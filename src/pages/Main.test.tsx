import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Main from './Main';

const view = () => {
   const { container } = render(<Main />);
   const cell = (row: number, col: number) => {
      const found = container.querySelector(`[data-row="${row}"][data-col="${col}"]`);
      if (!found) throw new Error(`no cell at ${row}, ${col}`);
      return found;
   };
   return {
      cell,
      living: () => container.querySelectorAll('.cell.alive').length,
      status: () => container.querySelector('.status-display')?.textContent,
      press: (name: string) => fireEvent.click(screen.getByRole('button', { name })),
      drawBlinker: () => [1, 2, 3].forEach((col) => fireEvent.click(cell(2, col)))
   };
};

describe('Main', () => {
   beforeEach(() => {
      vi.useFakeTimers();
   });

   afterEach(() => {
      cleanup();
      vi.useRealTimers();
   });

   it('toggles a clicked cell', () => {
      const game = view();
      fireEvent.click(game.cell(0, 0));
      expect(game.cell(0, 0).classList.contains('alive')).toBe(true);
      fireEvent.click(game.cell(0, 0));
      expect(game.cell(0, 0).classList.contains('alive')).toBe(false);
   });

   it('advances one generation', () => {
      const game = view();
      game.drawBlinker();
      game.press('Advance +1 Generation');
      expect(game.cell(1, 2).classList.contains('alive')).toBe(true);
      expect(game.cell(2, 1).classList.contains('alive')).toBe(false);
      expect(game.status()).toContain('Age (in ticks): 1');
   });

   it('runs and stops the clock', () => {
      const game = view();
      game.drawBlinker();
      game.press('RUN Clock');
      // One act() per tick: the effect restarts the interval after each render.
      act(() => vi.advanceTimersByTime(1000));
      act(() => vi.advanceTimersByTime(1000));
      game.press('STOP Clock');
      act(() => vi.advanceTimersByTime(5000));
      expect(game.status()).toContain('Age (in ticks): 2');
   });

   it('resets the board and seeds a random one', () => {
      const game = view();
      game.drawBlinker();
      game.press('Reset Board');
      expect(game.living()).toBe(0);
      game.press('New Random Population');
      expect(game.living()).toBeGreaterThan(0);
   });
});
