import draw from "./draw";
import setup from "./setup";
import "./style.css";

setup();

function animate(): void {
  // setInterval(draw, 500);
  draw();

  requestAnimationFrame(animate);
}

animate();
