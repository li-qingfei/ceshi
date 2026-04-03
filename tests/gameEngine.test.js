import GameEngine from '@/game/GameEngine';

// 创建Canvas元素用于测试
const createCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 400;
    return canvas;
};

describe('GameEngine', () => {
    describe('初始化', () => {
        it('应该能够创建GameEngine实例', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            expect(engine).toBeDefined();
        });

        it('应该初始化正确的游戏状态', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            expect(engine.snake).toBeDefined();
            expect(engine.food).toBeDefined();
            expect(engine.direction).toEqual({ x: 1, y: 0 });
            expect(engine.score).toBe(0);
            expect(engine.highScore).toBeDefined();
            expect(engine.gameRunning).toBe(false);
        });

        it('应该正确加载最高分', () => {
            const canvas = createCanvas();
            const mockHighScore = '100';
            jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(mockHighScore);
            const engine = new GameEngine(canvas);
            expect(engine.highScore).toBe(mockHighScore);
        });
    });

    describe('游戏控制', () => {
        it('应该能够开始游戏', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            expect(engine.gameRunning).toBe(true);
        });

        it('应该能够暂停和继续游戏', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            engine.pause();
            expect(engine.gamePaused).toBe(true);
            engine.resume();
            expect(engine.gamePaused).toBe(false);
        });

        it('应该能够结束游戏', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            engine.end();
            expect(engine.gameRunning).toBe(false);
        });
    });

    describe('游戏逻辑', () => {
        it('应该能够移动蛇', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            const initialSnake = engine.snake;
            engine.move();
            expect(engine.snake).not.toEqual(initialSnake);
        });

        it('应该能够吃到食物', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            // 模拟蛇头位于食物位置
            engine.snake[0].x = engine.food.x;
            engine.snake[0].y = engine.food.y;
            engine.move();
            expect(engine.score).toBe(10); // 每次吃食物得10分
            // 食物应该在新位置
            expect(engine.food).not.toEqual({ x: engine.snake[0].x, y: engine.snake[0].y });
        });

        it('应该能够检测边界碰撞', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            // 移动蛇头到边界
            engine.snake[0].x = -1;
            engine.move();
            expect(engine.gameRunning).toBe(false);
        });

        it('应该能够检测自身碰撞', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            // 模拟蛇头碰到身体
            engine.snake = [
                { x: 0, y: 0 },
                { x: 1, y: 0 },
                { x: 2, y: 0 },
                { x: 3, y: 0 },
                { x: 3, y: 1 },
                { x: 2, y: 1 },
                { x: 1, y: 1 },
                { x: 0, y: 1 },
                { x: 0, y: 0 }, // 蛇头再次到达原点
            ];
            engine.move();
            expect(engine.gameRunning).toBe(false);
        });

        it('应该能够更新最高分', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            engine.start();
            engine.score = 200;
            engine.end();
            expect(parseInt(localStorage.getItem('snakeHighScore'))).toBeGreaterThan(0);
        });
    });

    describe('音频系统', () => {
        it('应该能够播放背景音乐', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            const spyPlay = jest.spyOn(Howl.prototype, 'play');
            engine.playBackgroundMusic();
            expect(spyPlay).toHaveBeenCalled();
        });

        it('应该能够播放吃食物的声音', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            const spyPlay = jest.spyOn(Howl.prototype, 'play');
            engine.playEatSound();
            expect(spyPlay).toHaveBeenCalled();
        });

        it('应该能够播放游戏结束的声音', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            const spyPlay = jest.spyOn(Howl.prototype, 'play');
            engine.playGameOverSound();
            expect(spyPlay).toHaveBeenCalled();
        });

        it('应该能够播放移动的声音', () => {
            const canvas = createCanvas();
            const engine = new GameEngine(canvas);
            const spyPlay = jest.spyOn(Howl.prototype, 'play');
            engine.playMoveSound();
            expect(spyPlay).toHaveBeenCalled();
        });
    });
});
