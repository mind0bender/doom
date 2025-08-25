import Cell from "./cell";
import Color from "./color";

export default class Grid {
  private mat: Cell[][] = [];
  constructor(resolutionX: number, resolutionY: number) {
    if (!(resolutionX * resolutionY)) throw new Error("Cell count cannot be 0");
    const gridContainer: HTMLDivElement = document.createElement<"div">("div");
    for (let j: number = 0; j < resolutionY; j++) {
      const row: Cell[] = [];
      for (let i: number = 0; i < resolutionX; i++) {
        row.push(
          new Cell(
            i / resolutionX,
            j / resolutionY,
            1 / resolutionX,
            1 / resolutionY,
            gridContainer
          )
        );
      }
      this.mat.push(row);
    }
    gridContainer.style.color = "#fff";
    document.body.appendChild(gridContainer);
  }
  display(): void {
    this.mat.forEach((row: Cell[]): void => {
      row.forEach((cell: Cell): void => {
        cell.display();
      });
    });
  }
  rise(dimProb: number = 0.5): void {
    for (let j: number = 0; j < this.mat.length; j++) {
      const row: Cell[] = this.mat[j];
      for (let i: number = 0; i < row.length; i++) {
        const cell: Cell = row[i];
        if (j === this.mat.length - 1) {
          cell.setBrightness(Color.getMaxBrightness());
          cell.setNextBrightnessFrom([cell]);
        } else {
          const cellAtBottom: Cell = this.mat[j + 1][i];
          const prevCells: Cell[] = [cellAtBottom];
          if (i > 0) {
            const cellAtBL: Cell = this.mat[j + 1][i - 1];
            prevCells.push(cellAtBL);
          }
          if (i < this.mat[j].length - 1) {
            const cellAtBR: Cell = this.mat[j + 1][i + 1];
            prevCells.push(cellAtBR);
          }

          cell.setNextBrightnessFrom(prevCells, dimProb);
        }
      }
    }
  }
}
