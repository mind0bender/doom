import draw from "./draw";
import setup from "./setup";
import "./style.css";

setup();

function animate(): void {
  //   setInterval(draw, 30);
  draw();
  requestAnimationFrame(animate);
}

animate();
