let segments = 30;
let segLength = 15;
let x = [], y = [], angle = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  stroke(255);
  strokeWeight(2);

  for (let i = 0; i < segments; i++) {
    x[i] = width / 2;
    y[i] = height / 2;
    angle[i] = 0;
  }
}

function draw() {
  background(0);
  dragSegment(0, mouseX, mouseY);

  for (let i = 1; i < segments; i++) {
    dragSegment(i, x[i - 1], y[i - 1]);
  }

  drawSpine();
  drawTail();
  drawLegs();
  drawHead();
}

function dragSegment(i, xin, yin) {
  let dx = xin - x[i];
  let dy = yin - y[i];
  angle[i] = atan2(dy, dx);
  x[i] = xin - cos(angle[i]) * segLength;
  y[i] = yin - sin(angle[i]) * segLength;

  push();
  translate(x[i], y[i]);
  rotate(angle[i]);
  line(0, 0, segLength, 0);
  pop();
}

function drawSpine() {
  for (let i = 1; i < segments - 5; i++) {
    let spineAngle = angle[i] + HALF_PI;
    let px = x[i];
    let py = y[i];
    let spineLen = 5 + noise(i * 0.1, frameCount * 0.01) * 10;

    let sx = px + cos(spineAngle) * spineLen;
    let sy = py + sin(spineAngle) * spineLen;
    line(px, py, sx, sy);
  }
}

function drawTail() {
  for (let i = segments - 5; i < segments; i++) {
    let t = map(i, segments - 5, segments, 10, 2);
    let spineAngle = angle[i] + HALF_PI;
    let sx = x[i] + cos(spineAngle) * t;
    let sy = y[i] + sin(spineAngle) * t;
    line(x[i], y[i], sx, sy);
  }
}

function drawLegs() {
  for (let i = 3; i < segments - 6; i += 5) {
    push();
    translate(x[i], y[i]);
    rotate(angle[i]);

    // front and rear legs
    line(0, 0, 10, 10);
    line(0, 0, -10, 10);

    pop();
  }
}

function drawHead() {
  push();
  translate(x[0], y[0]);
  rotate(angle[0]);

  // head triangle
  fill(255);
  triangle(0, 0, -10, -8, -10, 8);

  // eyes
  fill(0);
  ellipse(-6, -4, 3, 3);
  ellipse(-6, 4, 3, 3);

  pop();
}
