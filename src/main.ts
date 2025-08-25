import draw from "./draw";
import setup from "./setup";
import "./style.css";

setup();

function animate(): void {
  draw();
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
