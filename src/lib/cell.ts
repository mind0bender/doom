import Color from "./color";

export default class Cell {
  // 3 levels, 0 is off
  private brightness: number;
  private ele: HTMLDivElement;
  constructor(
    xPos: number,
    yPos: number,
    width: number,
    height: number,
    gridEle: HTMLDivElement
  ) {
    this.brightness = Color.getMaxBrightness();
    this.ele = document.createElement<"div">("div");
    gridEle.appendChild(this.ele);
    this.ele.style.position = "fixed";
    this.ele.style.top = `${yPos * 100}vh`;
    this.ele.style.left = `${xPos * 100}vw`;
    this.ele.style.width = `${(width + 0.01) * 100}vw`;
    this.ele.style.height = `${(height + 0.01) * 100}vh`;
    this.ele.style.backgroundColor = Color.getHex(this.brightness);
  }
  public getNextBrightness(dimProb: number = 0.5): number {
    const shouldDim: boolean = Math.random() < dimProb;
    return this.brightness - (shouldDim ? 1 : 0);
  }
  public setBrightness(brightness: number): void {
    this.brightness = brightness;
  }
  public display(): void {}
}
