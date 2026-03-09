// 游戏配置
const COLS = 10;
const ROWS = 20;
const BLOCK_SIZE = 30;
const COLORS = [
    '#000000',  // 空
    '#00ffff',  // I - 青色
    '#0000ff',  // J - 蓝色
    '#ff7f00',  // L - 橙色
    '#ffff00',  // O - 黄色
    '#00ff00',  // S - 绿色
    '#800080',  // T - 紫色
    '#ff0000'   // Z - 红色
];

// 方块形状定义
const SHAPES = [
    [], // 空
    [[1,1,1,1]], // I
    [[1,0,0],[1,1,1]], // J
    [[0,0,1],[1,1,1]], // L
    [[1,1],[1,1]], // O
    [[0,1,1],[1,1,0]], // S
    [[0,1,0],[1,1,1]], // T
    [[1,1,0],[0,1,1]]  // Z
];

// 游戏状态
let canvas, ctx, nextCanvas, nextCtx;
let board = [];
let score = 0;
let level = 1;
let lines = 0;
let currentPiece = null;
let nextPiece = null;
let gameOver = false;
let gameLoop = null;
let dropInterval = 1000;
let lastDropTime = 0;

// 初始化
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    nextCanvas = document.getElementById('nextCanvas');
    nextCtx = nextCanvas.getContext('2d');
    
    // 创建空白游戏板
    board = Array(ROWS).fill(null).map(() => Array(COLS).fill(0));
    
    // 初始化方块
    nextPiece = createPiece();
    spawnPiece();
    
    // 绑定控制
    bindControls();
    
    // 开始游戏循环
    gameLoop = setInterval(update, 16);
    lastDropTime = Date.now();
}

// 创建新方块
function createPiece() {
    const type = Math.floor(Math.random() * 7) + 1;
    return {
        type: type,
        shape: SHAPES[type],
        x: Math.floor(COLS / 2) - Math.floor(SHAPES[type][0].length / 2),
        y: 0
    };
}

// 生成方块
function spawnPiece() {
    currentPiece = nextPiece;
    nextPiece = createPiece();
    
    if (collision(currentPiece.x, currentPiece.y, currentPiece.shape)) {
        endGame();
    }
    
    drawNext();
}

// 碰撞检测
function collision(x, y, shape) {
    for (let row = 0; row < shape.length; row++) {
        for (let col = 0; col < shape[row].length; col++) {
            if (shape[row][col]) {
                const newX = x + col;
                const newY = y + row;
                
                if (newX < 0 || newX >= COLS || newY >= ROWS) {
                    return true;
                }
                
                if (newY >= 0 && board[newY][newX]) {
                    return true;
                }
            }
        }
    }
    return false;
}

// 旋转方块
function rotate() {
    if (!currentPiece) return;
    
    const rotated = currentPiece.shape[0].map((_, i) =>
        currentPiece.shape.map(row => row[i]).reverse()
    );
    
    if (!collision(currentPiece.x, currentPiece.y, rotated)) {
        currentPiece.shape = rotated;
    }
}

// 移动方块
function move(dir) {
    if (!currentPiece) return;
    
    const newX = currentPiece.x + dir;
    if (!collision(newX, currentPiece.y, currentPiece.shape)) {
        currentPiece.x = newX;
    }
}

// 下落方块
function drop() {
    if (!currentPiece) return;
    
    const newY = currentPiece.y + 1;
    if (!collision(currentPiece.x, newY, currentPiece.shape)) {
        currentPiece.y = newY;
        return true;
    } else {
        merge();
        return false;
    }
}

// 直接落地
function hardDrop() {
    if (!currentPiece) return;
    
    while (drop()) {
        score += 2; // 硬降获得额外分数
    }
    updateScore();
}

// 合并方块到游戏板
function merge() {
    if (!currentPiece) return;
    
    currentPiece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) {
                const boardY = currentPiece.y + y;
                const boardX = currentPiece.x + x;
                if (boardY >= 0) {
                    board[boardY][boardX] = currentPiece.type;
                }
            }
        });
    });
    
    clearLines();
    spawnPiece();
}

// 清除完整的行
function clearLines() {
    let linesCleared = 0;
    
    for (let row = ROWS - 1; row >= 0; row--) {
        if (board[row].every(cell => cell !== 0)) {
            board.splice(row, 1);
            board.unshift(Array(COLS).fill(0));
            linesCleared++;
            row++; // 重新检查当前行
        }
    }
    
    if (linesCleared > 0) {
        lines += linesCleared;
        score += [0, 100, 300, 500, 800][linesCleared] * level;
        level = Math.floor(lines / 10) + 1;
        dropInterval = Math.max(100, 1000 - (level - 1) * 100);
        updateScore();
    }
}

// 更新分数显示
function updateScore() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    document.getElementById('lines').textContent = lines;
}

// 游戏循环
function update() {
    if (gameOver) return;
    
    const now = Date.now();
    if (now - lastDropTime > dropInterval) {
        drop();
        lastDropTime = now;
    }
    
    draw();
}

// 绘制游戏板
function draw() {
    // 清空画布
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制已固定的方块
    board.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) {
                drawBlock(ctx, x, y, value);
            }
        });
    });
    
    // 绘制当前方块
    if (currentPiece) {
        currentPiece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value) {
                    drawBlock(ctx, currentPiece.x + x, currentPiece.y + y, currentPiece.type);
                }
            });
        });
    }
    
    // 绘制网格线
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= COLS; i++) {
        ctx.beginPath();
        ctx.moveTo(i * BLOCK_SIZE, 0);
        ctx.lineTo(i * BLOCK_SIZE, ROWS * BLOCK_SIZE);
        ctx.stroke();
    }
    for (let i = 0; i <= ROWS; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * BLOCK_SIZE);
        ctx.lineTo(COLS * BLOCK_SIZE, i * BLOCK_SIZE);
        ctx.stroke();
    }
}

// 绘制单个方块
function drawBlock(context, x, y, type) {
    const px = x * BLOCK_SIZE;
    const py = y * BLOCK_SIZE;
    
    context.fillStyle = COLORS[type];
    context.fillRect(px + 1, py + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);
    
    // 添加高光效果
    context.fillStyle = 'rgba(255, 255, 255, 0.3)';
    context.fillRect(px + 1, py + 1, BLOCK_SIZE - 2, BLOCK_SIZE / 3);
}

// 绘制下一个方块
function drawNext() {
    nextCtx.fillStyle = '#000';
    nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height);
    
    if (nextPiece) {
        const offsetX = (4 - nextPiece.shape[0].length) / 2;
        const offsetY = (4 - nextPiece.shape.length) / 2;
        
        nextPiece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value) {
                    const px = (offsetX + x) * BLOCK_SIZE;
                    const py = (offsetY + y) * BLOCK_SIZE;
                    
                    nextCtx.fillStyle = COLORS[nextPiece.type];
                    nextCtx.fillRect(px + 1, py + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);
                    
                    nextCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                    nextCtx.fillRect(px + 1, py + 1, BLOCK_SIZE - 2, BLOCK_SIZE / 3);
                }
            });
        });
    }
}

// 结束游戏
function endGame() {
    gameOver = true;
    clearInterval(gameLoop);
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOverOverlay').classList.add('active');
}

// 重新开始
function restart() {
    gameOver = false;
    score = 0;
    level = 1;
    lines = 0;
    dropInterval = 1000;
    board = Array(ROWS).fill(null).map(() => Array(COLS).fill(0));
    updateScore();
    nextPiece = createPiece();
    spawnPiece();
    document.getElementById('gameOverOverlay').classList.remove('active');
    lastDropTime = Date.now();
    gameLoop = setInterval(update, 16);
}

// 绑定控制
function bindControls() {
    // 键盘控制
    document.addEventListener('keydown', (e) => {
        if (gameOver) return;
        
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                move(-1);
                break;
            case 'ArrowRight':
                e.preventDefault();
                move(1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                drop();
                lastDropTime = Date.now();
                break;
            case 'ArrowUp':
                e.preventDefault();
                rotate();
                break;
            case ' ':
                e.preventDefault();
                hardDrop();
                break;
        }
    });
    
    // 触摸控制
    document.getElementById('leftBtn').addEventListener('click', () => move(-1));
    document.getElementById('rightBtn').addEventListener('click', () => move(1));
    document.getElementById('downBtn').addEventListener('click', () => {
        drop();
        lastDropTime = Date.now();
    });
    document.getElementById('rotateBtn').addEventListener('click', () => rotate());
    document.getElementById('dropBtn').addEventListener('click', () => hardDrop());
    document.getElementById('restartBtn').addEventListener('click', () => restart());
}

// 启动游戏
window.addEventListener('load', init);
