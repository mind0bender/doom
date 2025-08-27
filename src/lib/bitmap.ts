export interface Position {
  x: number;
  y: number;
}

export interface BoundingRect extends Position {
  w: number;
  h: number;
}

export default class Bitmap {
  private data: bigint[];
  private pos: Position;
  private width: number;
  constructor(data: bigint[], pos: Position, width: number) {
    this.data = data;
    this.pos = pos;
    this.width = width;
  }
  public getBit(i: number, j: number): boolean | 1 | 0 {
    i -= this.pos.x;
    j -= this.pos.y;
    const row: bigint = this.data[j];
    const shift: bigint = BigInt(this.width - i - 1);
    const bit: 1 | 0 = Number((row >> shift) & 1n) as 1 | 0;
    console.table({
      shift,
      row: row.toString(2),
      afterShift: (row >> shift).toString(2),
      bit,
      i,
      j,
    });
    return bit;
  }
  public getBoundingRect(): BoundingRect {
    if (!this.data.length)
      return {
        ...this.pos,
        w: 0,
        h: this.data.length,
      };
    return {
      ...this.pos,
      w: this.pos.x + this.width,
      h: this.pos.y + this.data.length,
    };
  }
}
