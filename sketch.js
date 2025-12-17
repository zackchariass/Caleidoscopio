// =======================
// CONFIGURACIÓN
// =======================

// Simetría base (detalle oculto)
let symmetry = 24;
let angle = 360 / symmetry;

// Control de trazos
let strokeCount = 0;
let hiddenMode = false;
let drawing = false;

// =======================
// SETUP
// =======================

function setup() {
  createCanvas(windowWidth * 0.95, windowHeight * 0.6);
  angleMode(DEGREES);
  background(15);
}

// =======================
// DRAW
// =======================

function draw() {
  translate(width / 2, height / 2);

  let x, y, px, py;

  // Detectar mouse o touch
  if (touches.length > 0) {
    x = touches[0].x;
    y = touches[0].y;
    px = pmouseX;
    py = pmouseY;
  } else {
    x = mouseX;
    y = mouseY;
    px = pmouseX;
    py = pmouseY;
  }

  let isPressed = mouseIsPressed || touches.length > 0;

  // Detectar inicio de trazo
  if (isPressed && !drawing) {
    drawing = true;
  }

  // Detectar fin de trazo
  if (!isPressed && drawing) {
    drawing = false;

    if (!hiddenMode) {
      strokeCount++;

      if (strokeCount >= 3) {
        hiddenMode = true;
      }
    }
  }

  // Dibujar solo si está dentro del canvas
  if (x > 0 && x < width && y > 0 && y < height && isPressed) {
    let lineStartX = x - width / 2;
    let lineStartY = y - height / 2;
    let lineEndX = px - width / 2;
    let lineEndY = py - height / 2;

    for (let i = 0; i < symmetry; i++) {
      rotate(angle);

      // Estilo según modo
      if (hiddenMode) {
        stroke(220);
        strokeWeight(0.6);
      } else {
        stroke(180);
        strokeWeight(1);
      }

      line(lineStartX, lineStartY, lineEndX, lineEndY);

      push();
      scale(1, -1);
      line(lineStartX, lineStartY, lineEndX, lineEndY);
      pop();
    }
  }
}

// =======================
// RESPONSIVE
// =======================

function windowResized() {
  resizeCanvas(windowWidth * 0.95, windowHeight * 0.6);
  background(15);
}