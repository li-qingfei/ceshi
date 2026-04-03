import { Howl } from 'howler';

// 游戏常量
const GRID_SIZE = 20;
const TILE_COUNT = 30;
const FPS = 10;

// 检查音频文件是否存在的辅助函数
const audioFileExists = (src) => {
    return new Promise((resolve) => {
        const audio = new Audio();
        audio.src = src;
        audio.onerror = () => resolve(false);
        audio.oncanplaythrough = () => resolve(true);
        audio.load();
    });
};

// 游戏音效
let sounds = {};

// 初始化音频系统
const initAudio = async () => {
    try {
        // 尝试加载音频文件
        sounds = {
            eat: new Howl({ src: ['assets/sounds/eat.wav', 'assets/sounds/eat.mp3'], volume: 0.7 }),
            gameOver: new Howl({ src: ['assets/sounds/gameOver.wav', 'assets/sounds/gameOver.mp3'], volume: 0.8 }),
            move: new Howl({ src: ['assets/sounds/move.wav', 'assets/sounds/move.mp3'], volume: 0.3 }),
            background: new Howl({ src: ['assets/sounds/background.mp3'], volume: 0.5, loop: true }),
        };
    } catch (error) {
        console.warn('音频加载失败:', error);
        // 如果音频加载失败，创建一个空的音频系统
        sounds = {
            eat: { play: () => {} },
            gameOver: { play: () => {} },
            move: { play: () => {} },
            background: { play: () => {}, pause: () => {}, stop: () => {}, playing: () => false },
        };
    }
};

// 初始化音频系统
initAudio();

class GameEngine {
    constructor(canvas, onGameStateChange) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.onGameStateChange = onGameStateChange;
        this.gameMode = 'wallDeath'; // 'wallDeath' 撞墙就死, 'wallWrap' 穿墙模式
        this.speed = 10; // 蛇的速度，值越大速度越快
        this.loadSettings(); // 从本地存储加载设置
        this.reset();
    }

    // 从本地存储加载游戏设置
    loadSettings() {
        const savedSettings = localStorage.getItem('snakeSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);

            if (settings.gameSpeed) {
                // 如果有直接的速度设置，优先使用
                this.speed = settings.gameSpeed;
            } else if (settings.difficulty) {
                // 根据难度设置速度
                const difficultyMap = {
                    'easy': 8,
                    'normal': 10,
                    'hard': 13,
                    'expert': 16
                };
                this.speed = difficultyMap[settings.difficulty] || 10;
            }
        }
    }

    // 重置游戏状态
    reset() {
        this.snake = [{ x: 15, y: 10 }];
        this.food = { x: 20, y: 15 };
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameLoop = null;
        this.startTime = null;
        this.totalTime = 0;
        this.foodCount = 0;
    }

    // 启动游戏
    start() {
        if (this.gameRunning) return;

        this.gameRunning = true;
        this.gamePaused = false;
        this.startTime = Date.now();
        this.playBackgroundMusic();

        // 初始化游戏状态
        this.snake = [{ x: 15, y: 10 }];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.score = 0;
        this.foodCount = 0;
        this.generateFood();
        this.draw();

        // 根据速度计算游戏循环间隔（速度越快，间隔越短）
        const interval = Math.max(50, 1000 / this.speed);
        this.gameLoop = setInterval(() => this.gameLoopFunction(), interval);
    }

    // 设置游戏模式
    setGameMode(mode) {
        this.gameMode = mode;
    }

    // 设置游戏速度
    setSpeed(speed) {
        this.speed = speed;
    }

    // 游戏主循环
    gameLoopFunction() {
        if (!this.gameRunning || this.gamePaused) return;

        // 更新方向
        this.direction = this.nextDirection;

        // 移动蛇头
        let head = {
            x: this.snake[0].x + this.direction.x,
            y: this.snake[0].y + this.direction.y,
        };

        // 根据游戏模式处理边界碰撞
        if (this.gameMode === 'wallWrap') {
            // 穿墙模式：穿越到对面
            if (head.x < 0) head.x = TILE_COUNT - 1;
            else if (head.x >= TILE_COUNT) head.x = 0;
            if (head.y < 0) head.y = TILE_COUNT - 1;
            else if (head.y >= TILE_COUNT) head.y = 0;
        } else {
            // 撞墙就死模式
            if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
                this.endGame();
                return;
            }
        }

        // 检查自身碰撞
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.endGame();
            return;
        }

        // 添加新头部
        this.snake.unshift(head);

        // 检查食物碰撞
        if (head.x === this.food.x && head.y === this.food.y) {
            this.eatFood();
        } else {
            // 移除尾部
            this.snake.pop();
        }

        // 更新游戏状态
        this.updateGameState();

        // 绘制游戏
        this.draw();
    }

    // 吃食物
    eatFood() {
        this.score += 10;
        this.foodCount++;
        this.playEatSound();
        this.generateFood();

        // 更新最高分
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
    }

    // 生成食物
    generateFood() {
        do {
            this.food = {
                x: Math.floor(Math.random() * TILE_COUNT),
                y: Math.floor(Math.random() * TILE_COUNT),
            };
        } while (this.snake.some(segment => segment.x === this.food.x && segment.y === this.food.y));
    }

    // 暂停/继续游戏
    togglePause() {
        if (!this.gameRunning) return;

        this.gamePaused = !this.gamePaused;

        if (this.gamePaused) {
            this.pauseBackgroundMusic();
        } else {
            this.playBackgroundMusic();
        }

        this.updateGameState();
    }

    // 结束游戏
    endGame() {
        this.gameRunning = false;
        clearInterval(this.gameLoop);
        this.stopBackgroundMusic();
        this.playGameOverSound();

        // 计算游戏时间
        this.totalTime = Math.floor((Date.now() - this.startTime) / 1000);

        // 保存分数到排行榜
        this.saveScoreToLeaderboard();

        this.updateGameState();
    }

    // 保存分数到排行榜
    saveScoreToLeaderboard() {
        const newScore = {
            score: this.score,
            date: new Date().toLocaleDateString(),
            time: this.totalTime,
            foodCount: this.foodCount,
        };

        // 获取现有排行榜数据
        let scores = [];
        const savedScores = localStorage.getItem('snakeScores');
        if (savedScores) {
            scores = JSON.parse(savedScores);
        }

        // 添加新分数
        scores.push(newScore);

        // 保存到本地存储
        localStorage.setItem('snakeScores', JSON.stringify(scores));
    }

    // 设置方向
    setDirection(dx, dy) {
        // 防止反向移动
        if (dx === -this.direction.x && dy === -this.direction.y) {
            return;
        }

        this.nextDirection = { x: dx, y: dy };
    }

    // 绘制游戏
    draw() {
        // 清空画布
        this.ctx.fillStyle = '#f0f0f0';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制网格
        this.drawGrid();

        // 绘制食物
        this.drawFood();

        // 绘制蛇
        this.drawSnake();
    }

    // 绘制网格
    drawGrid() {
        this.ctx.strokeStyle = '#ddd';
        this.ctx.lineWidth = 1;

        for (let i = 0; i <= TILE_COUNT; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * GRID_SIZE, 0);
            this.ctx.lineTo(i * GRID_SIZE, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i * GRID_SIZE);
            this.ctx.lineTo(this.canvas.width, i * GRID_SIZE);
            this.ctx.stroke();
        }
    }

    // 绘制食物
    drawFood() {
        const gradient = this.ctx.createRadialGradient(
            this.food.x * GRID_SIZE + GRID_SIZE / 2,
            this.food.y * GRID_SIZE + GRID_SIZE / 2,
            0,
            this.food.x * GRID_SIZE + GRID_SIZE / 2,
            this.food.y * GRID_SIZE + GRID_SIZE / 2,
            GRID_SIZE / 2
        );

        gradient.addColorStop(0, '#ff6b6b');
        gradient.addColorStop(0.5, '#e74c3c');
        gradient.addColorStop(1, '#c0392b');

        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * GRID_SIZE + GRID_SIZE / 2,
            this.food.y * GRID_SIZE + GRID_SIZE / 2,
            GRID_SIZE / 2 - 2,
            0,
            2 * Math.PI
        );
        this.ctx.fill();

        // 添加高光效果
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * GRID_SIZE + GRID_SIZE / 3,
            this.food.y * GRID_SIZE + GRID_SIZE / 3,
            GRID_SIZE / 6,
            0,
            2 * Math.PI
        );
        this.ctx.fill();
    }

    // 绘制蛇
    drawSnake() {
        this.snake.forEach((segment, index) => {
            const gradient = this.ctx.createLinearGradient(
                segment.x * GRID_SIZE,
                segment.y * GRID_SIZE,
                segment.x * GRID_SIZE + GRID_SIZE,
                segment.y * GRID_SIZE + GRID_SIZE
            );

            if (index === 0) {
                gradient.addColorStop(0, '#2ecc71');
                gradient.addColorStop(1, '#27ae60');
            } else {
                const alpha = 1 - (index * 0.1);
                gradient.addColorStop(0, `rgba(46, 204, 113, ${alpha})`);
                gradient.addColorStop(1, `rgba(39, 174, 96, ${alpha})`);
            }

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(
                segment.x * GRID_SIZE + 1,
                segment.y * GRID_SIZE + 1,
                GRID_SIZE - 2,
                GRID_SIZE - 2
            );

            // 蛇头眼睛
            if (index === 0) {
                this.drawEyes(segment);
            }
        });
    }

    // 绘制眼睛
    drawEyes(head) {
        const eyeSize = 3;
        const eyeOffset = 5;
        this.ctx.fillStyle = '#fff';

        if (this.direction.x === 1) { // 向右
            this.ctx.beginPath();
            this.ctx.arc(
                head.x * GRID_SIZE + GRID_SIZE - eyeOffset,
                head.y * GRID_SIZE + eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.arc(
                head.x * GRID_SIZE + GRID_SIZE - eyeOffset,
                head.y * GRID_SIZE + GRID_SIZE - eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.fill();
        } else if (this.direction.x === -1) { // 向左
            this.ctx.beginPath();
            this.ctx.arc(
                head.x * GRID_SIZE + eyeOffset,
                head.y * GRID_SIZE + eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.arc(
                head.x * GRID_SIZE + eyeOffset,
                head.y * GRID_SIZE + GRID_SIZE - eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.fill();
        } else if (this.direction.y === 1) { // 向下
            this.ctx.beginPath();
            this.ctx.arc(
                head.x * GRID_SIZE + eyeOffset,
                head.y * GRID_SIZE + GRID_SIZE - eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.arc(
                head.x * GRID_SIZE + GRID_SIZE - eyeOffset,
                head.y * GRID_SIZE + GRID_SIZE - eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.fill();
        } else if (this.direction.y === -1) { // 向上
            this.ctx.beginPath();
            this.ctx.arc(
                head.x * GRID_SIZE + eyeOffset,
                head.y * GRID_SIZE + eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.arc(
                head.x * GRID_SIZE + GRID_SIZE - eyeOffset,
                head.y * GRID_SIZE + eyeOffset,
                eyeSize,
                0,
                2 * Math.PI
            );
            this.ctx.fill();
        }
    }

    // 更新游戏状态
    updateGameState() {
        if (this.onGameStateChange) {
            this.onGameStateChange({
                score: this.score,
                highScore: this.highScore,
                gameRunning: this.gameRunning,
                gamePaused: this.gamePaused,
                foodCount: this.foodCount,
                totalTime: this.totalTime,
                isGameOver: !this.gameRunning && this.startTime !== null,
            });
        }
    }

    // 音频控制
    playBackgroundMusic() {
        if (!sounds.background.playing()) {
            sounds.background.play();
        }
    }

    pauseBackgroundMusic() {
        if (sounds.background.playing()) {
            sounds.background.pause();
        }
    }

    stopBackgroundMusic() {
        sounds.background.stop();
    }

    playEatSound() {
        sounds.eat.play();
    }

    playGameOverSound() {
        sounds.gameOver.play();
    }

    playMoveSound() {
        sounds.move.play();
    }

    // 高分数管理
    loadHighScore() {
        return localStorage.getItem('snakeHighScore') || 0;
    }

    saveHighScore() {
        localStorage.setItem('snakeHighScore', this.highScore);
    }
}

export default GameEngine;
