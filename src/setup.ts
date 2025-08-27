import type Cell from "./lib/cell";
import Color from "./lib/color";
import Grid from "./lib/grid";

export const size: { w: number; h: number } = {
  w: 120,
  h: 80,
};

export const grid: Grid = new Grid(size.w, size.h);

export default function setup(): void {
  grid.addEventListener("mouseover", (cell: Cell): void => {
    cell.setBrightness(Color.getMaxBrightness());
  });
}
