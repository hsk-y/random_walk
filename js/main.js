let circles = [];
let gridSize = 5;
let rectSize = 10;
let spacing = 40;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  let totalGridSize = spacing * (gridSize - 1);
  let startX = width / 2 - totalGridSize / 2;
  let startY = height / 2 - totalGridSize / 2;

  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      let circleX = startX + i * spacing;
      let circleY = startY + j * spacing;
      circles.push({ x: circleX, y: circleY });
    }
  }
}

function draw() {
  background(0, 20);

  // 色変化
  let r = 128 + 128 * sin(millis() * 0.001);
  let g = 128 + 128 * sin(millis() * 0.001 + PI / 2);
  let b = 128 + 128 * sin(millis() * 0.001 + PI);
  fill(r, g, b);

  // スピード変化
  let speed = 10 + 10 * sin(millis() * 0.001);

  for (let c of circles) {
    // ランダムな移動
    let dx = Math.round(random(-1, 1)) * speed;
    let dy = Math.round(random(-1, 1)) * speed;

    // マウス方向への少しのバイアス
    let attractionStrength = 0.002; // 小さいほど弱く引かれる（0.01〜0.05がオススメ）
    let toMouseX = (mouseX - c.x) * attractionStrength;
    let toMouseY = (mouseY - c.y) * attractionStrength;

    // 合計移動
    let newX = c.x + dx + toMouseX;
    let newY = c.y + dy + toMouseY;

    // 画面内に収める
    newX = constrain(newX, 0, width - rectSize);
    newY = constrain(newY, 0, height - rectSize);

    // 更新
    c.x = newX;
    c.y = newY;

    rect(c.x, c.y, rectSize, rectSize);
  }
}
