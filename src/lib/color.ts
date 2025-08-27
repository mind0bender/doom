export default class Color {
  private static MAX: number = 4;
  private static MIN: number = 0;
  static getMaxBrightness(): number {
    return this.MAX;
  }
  static getMinBrightness(): number {
    return this.MIN;
  }
  static getHex(brightness: number): string {
    switch (brightness) {
      case 0:
        return "#000";
      case 1:
        return "#006cf0";
      case 2:
        return "#3389f3";
      case 3:
        return "#66a7f6";
      case 4:
        return "#e6f0fe";
      default:
        // lets me use cells brighter than max
        return "#fff";
    }
  }
  static getDensityChar(brightness: number): string {
    switch (brightness) {
      case 0:
        return "%";
      case 1:
        return "#";
      case 2:
        return "*";
      case 3:
        return "+";
      case 4:
        return " ";
      default:
        return "@";
    }
  }
}
