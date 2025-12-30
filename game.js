const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 300;

// -------------------- GAME CONSTANTS --------------------
const ground = 260;
const gravity = 0.8;

// -------------------- PLAYER (NARRATOR) --------------------
const player = {
  x: 80,
  y: ground - 90,
  width: 40,
  height: 90,
  dy: 0,
  jumping: false,
};

// -------------------- CAT (PLUTO) --------------------
const cat = {
  x: canvas.width,
  y: ground - 40,
  width: 60,
  height: 40,
  speed: 5,
};

// -------------------- INPUT --------------------
document.addEventListener("keydown", (e) => {
  if ((e.code === "Space" || e.code === "ArrowUp") && !player.jumping) {
    player.dy = -15;
    player.jumping = true;
  }
});

// -------------------- DRAW FUNCTIONS --------------------

// Stick-figure narrator
function drawNarrator(x, y) {
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;

  // Head
  ctx.beginPath();
  ctx.arc(x + 20, y + 15, 12, 0, Math.PI * 2);
  ctx.stroke();

  // Body
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 27);
  ctx.lineTo(x + 20, y + 60);
  ctx.stroke();

  // Arms
  ctx.beginPath();
  ctx.moveTo(x + 5, y + 40);
  ctx.lineTo(x + 35, y + 40);
  ctx.stroke();

  // Legs
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 60);
  ctx.lineTo(x + 5, y + 90);
  ctx.moveTo(x + 20, y + 60);
  ctx.lineTo(x + 35, y + 90);
  ctx.stroke();
}

// Cat made of shapes
function drawCat(x, y) {
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;

  // Body
  ctx.beginPath();
  ctx.ellipse(x + 30, y + 25, 25, 15, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.arc(x + 55, y + 15, 10, 0, Math.PI * 2);
  ctx.stroke();

  // One eye (missing the other)
  ctx.beginPath();
  ctx.arc(x + 58, y + 15, 2, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.beginPath();
  ctx.moveTo(x + 48, y + 5);
  ctx.lineTo(x + 52, y - 5);
  ctx.lineTo(x + 56, y + 5);
  ctx.stroke();

  // Legs
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 40);
  ctx.lineTo(x + 20, y + 55);
  ctx.moveTo(x + 35, y + 40);
  ctx.lineTo(x + 35, y + 55);
  ctx.stroke();

  // Tail
  ctx.beginPath();
  ctx.moveTo(x + 5, y + 25);
  ctx.quadraticCurveTo(x - 15, y + 10, x - 20, y + 30);
  ctx.stroke();
}

// -------------------- GAME LOGIC --------------------
function updatePlayer() {
  player.y += player.dy;
  player.dy += gravity;

  if (player.y >= ground - player.height) {
    player.y = ground - player.height;
    player.dy = 0;
    player.jumping = false;
  }
}

function updateCat() {
  cat.x -= cat.speed;

  if (cat.x + cat.width < 0) {
    cat.x = canvas.width;
  }
}

// Simple collision detection
function checkCollision() {
  return (
    player.x < cat.x + cat.width &&
    player.x + player.width > cat.x &&
    player.y < cat.y + cat.height &&
    player.y + player.height > cat.y
  );
}

// -------------------- GAME LOOP --------------------
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Ground
  ctx.beginPath();
  ctx.moveTo(0, ground);
  ctx.lineTo(canvas.width, ground);
  ctx.stroke();

  updatePlayer();
  updateCat();

  drawNarrator(player.x, player.y);
  drawCat(cat.x, cat.y);

  if (checkCollision()) {
    ctx.font = "30px serif";
    ctx.fillText("Guilt Caught You", 280, 150);
    return;
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
