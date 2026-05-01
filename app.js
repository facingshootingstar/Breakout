// Breakout — Brick Breaker Game
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

let paddle = {x: W/2-40, y: H-20, w: 80, h: 10};
let ball = {x: W/2, y: H-30, r: 6, dx: 3, dy: -3};
let bricks = [], score = 0, lives = 3, level = 1, running = false;
const ROWS = 5, COLS = 8, BW = 52, BH = 16, BP = 4, BTOP = 40;
const COLORS = ['#f43f5e','#f97316','#eab308','#22c55e','#3b82f6','#a855f7'];

function initBricks() {
    bricks = [];
    for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
            bricks.push({x: c*(BW+BP)+20, y: r*(BH+BP)+BTOP, w: BW, h: BH, alive: true, color: COLORS[r%COLORS.length]});
}

function draw() {
    ctx.clearRect(0, 0, W, H);
    // Bricks
    bricks.forEach(b => { if (!b.alive) return; ctx.fillStyle = b.color; ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 4); ctx.fill(); });
    // Paddle
    ctx.fillStyle = '#e4e4f0';
    ctx.beginPath(); ctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 5); ctx.fill();
    // Ball
    ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI*2); ctx.fill();
    // Glow
    ctx.shadowBlur = 10; ctx.shadowColor = '#f43f5e'; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
}

function update() {
    if (!running) return;
    ball.x += ball.dx; ball.y += ball.dy;
    // Walls
    if (ball.x < ball.r || ball.x > W-ball.r) ball.dx = -ball.dx;
    if (ball.y < ball.r) ball.dy = -ball.dy;
    // Bottom
    if (ball.y > H) { lives--; document.getElementById('lives').textContent = lives; if (lives <= 0) { running = false; alert('Game Over! Score: ' + score); resetGame(); return; } resetBall(); return; }
    // Paddle
    if (ball.y + ball.r >= paddle.y && ball.x >= paddle.x && ball.x <= paddle.x + paddle.w) { ball.dy = -Math.abs(ball.dy); ball.dx += (ball.x - (paddle.x + paddle.w/2)) * 0.1; }
    // Bricks
    bricks.forEach(b => { if (!b.alive) return; if (ball.x > b.x && ball.x < b.x+b.w && ball.y-ball.r < b.y+b.h && ball.y+ball.r > b.y) { b.alive = false; ball.dy = -ball.dy; score += 10; document.getElementById('score').textContent = score; }});
    // Win
    if (bricks.every(b => !b.alive)) { level++; document.getElementById('level').textContent = level; ball.dx *= 1.1; ball.dy *= 1.1; initBricks(); resetBall(); }
}

function resetBall() { ball.x = W/2; ball.y = H-30; ball.dx = 3*(Math.random()>.5?1:-1); ball.dy = -3; }
function resetGame() { score = 0; lives = 3; level = 1; document.getElementById('score').textContent = 0; document.getElementById('lives').textContent = 3; document.getElementById('level').textContent = 1; initBricks(); resetBall(); }

function loop() { update(); draw(); requestAnimationFrame(loop); }

// Controls
document.addEventListener('mousemove', e => { const rect = canvas.getBoundingClientRect(); paddle.x = Math.max(0, Math.min(W - paddle.w, e.clientX - rect.left - paddle.w/2)); });
document.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') paddle.x = Math.max(0, paddle.x - 20); if (e.key === 'ArrowRight') paddle.x = Math.min(W-paddle.w, paddle.x + 20); if (e.key === ' ') running = true; });
canvas.addEventListener('click', () => { running = true; });

initBricks(); draw(); loop();
