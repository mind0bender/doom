import Bitmap from "./lib/bitmap";
import { grid } from "./setup";

const y: bigint[] = [];
const yBM: Bitmap = new Bitmap(
  y,
  {
    x: 40,
    y: 20,
  },
  16
);

export default function draw(): void {
  grid.addBitMap(yBM);
  grid.rise(0.15, 2);
}
