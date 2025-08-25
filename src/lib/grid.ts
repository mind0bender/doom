import Cell from "./cell";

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
}
