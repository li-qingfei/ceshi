class PerformanceMonitor {
    constructor() {
        this.frames = [];
        this.startTime = performance.now();
        this.stats = {
            fps: 0,
            avgFps: 0,
            minFps: Infinity,
            maxFps: 0,
            frameCount: 0,
            totalTime: 0,
            avgFrameTime: 0,
        };

        // 初始化DOM元素（如果不存在）
        this.createDOMElements();
    }

    createDOMElements() {
        // 性能监控面板
        const panel = document.createElement('div');
        panel.id = 'performance-monitor';
        panel.className = 'performance-monitor';
        panel.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 12px;
            z-index: 9999;
            display: none;
            border: 1px solid rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
        `;

        // FPS显示
        const fpsDiv = document.createElement('div');
        fpsDiv.id = 'fps-counter';
        fpsDiv.textContent = 'FPS: --';
        fpsDiv.style.color = 'green';

        // 平均FPS显示
        const avgFpsDiv = document.createElement('div');
        avgFpsDiv.id = 'avg-fps';
        avgFpsDiv.textContent = 'Avg FPS: --';

        // 最低/最高FPS显示
        const minMaxDiv = document.createElement('div');
        minMaxDiv.id = 'min-max-fps';
        minMaxDiv.textContent = 'Min/Max: --/--';

        // 帧计数显示
        const frameCountDiv = document.createElement('div');
        frameCountDiv.id = 'frame-count';
        frameCountDiv.textContent = 'Frames: 0';

        // 平均帧时间显示
        const frameTimeDiv = document.createElement('div');
        frameTimeDiv.id = 'avg-frame-time';
        frameTimeDiv.textContent = 'Frame Time: --ms';

        panel.appendChild(fpsDiv);
        panel.appendChild(avgFpsDiv);
        panel.appendChild(minMaxDiv);
        panel.appendChild(frameCountDiv);
        panel.appendChild(frameTimeDiv);

        // 切换按钮
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'toggle-performance';
        toggleBtn.textContent = '⚡';
        toggleBtn.title = 'Toggle Performance Monitor';
        toggleBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            width: 40px;
            height: 40px;
            background: rgba(0, 0, 0, 0.7);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            z-index: 10000;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;

        // 按钮悬停效果
        toggleBtn.addEventListener('mouseenter', () => {
            toggleBtn.style.transform = 'scale(1.1)';
            toggleBtn.style.background = 'rgba(0, 0, 0, 0.9)';
        });

        toggleBtn.addEventListener('mouseleave', () => {
            toggleBtn.style.transform = 'scale(1)';
            toggleBtn.style.background = 'rgba(0, 0, 0, 0.7)';
        });

        // 按钮点击事件
        toggleBtn.addEventListener('click', () => {
            const isVisible = panel.style.display !== 'none';
            panel.style.display = isVisible ? 'none' : 'block';
            toggleBtn.textContent = isVisible ? '⚡' : '⚡';
        });

        document.body.appendChild(panel);
        document.body.appendChild(toggleBtn);
    }

    update() {
        const now = performance.now();
        this.frames.push(now);

        // 只保留最近1秒内的帧数据
        const oneSecondAgo = now - 1000;
        while (this.frames.length > 0 && this.frames[0] < oneSecondAgo) {
            this.frames.shift();
        }

        // 计算FPS
        this.stats.fps = this.frames.length;

        // 更新统计数据
        this.stats.frameCount++;
        this.stats.totalTime = (now - this.startTime) / 1000;
        this.stats.avgFps = this.stats.frameCount / this.stats.totalTime;
        this.stats.avgFrameTime = this.stats.totalTime / this.stats.frameCount * 1000;
        this.stats.minFps = Math.min(this.stats.minFps, this.stats.fps);
        this.stats.maxFps = Math.max(this.stats.maxFps, this.stats.fps);

        // 更新DOM
        this.updateDOM();

        // 根据FPS颜色变化
        this.updateFPSColor();
    }

    updateDOM() {
        const fpsCounter = document.getElementById('fps-counter');
        const avgFps = document.getElementById('avg-fps');
        const minMaxFps = document.getElementById('min-max-fps');
        const frameCount = document.getElementById('frame-count');
        const avgFrameTime = document.getElementById('avg-frame-time');

        if (fpsCounter) {
            fpsCounter.textContent = `FPS: ${this.stats.fps}`;
        }

        if (avgFps) {
            avgFps.textContent = `Avg FPS: ${this.stats.avgFps.toFixed(1)}`;
        }

        if (minMaxFps) {
            minMaxFps.textContent = `Min/Max: ${this.stats.minFps.toFixed(0)}/${this.stats.maxFps.toFixed(0)}`;
        }

        if (frameCount) {
            frameCount.textContent = `Frames: ${this.stats.frameCount}`;
        }

        if (avgFrameTime) {
            avgFrameTime.textContent = `Frame Time: ${this.stats.avgFrameTime.toFixed(1)}ms`;
        }
    }

    updateFPSColor() {
        const fpsCounter = document.getElementById('fps-counter');
        if (fpsCounter) {
            if (this.stats.fps < 30) {
                fpsCounter.style.color = 'red';
            } else if (this.stats.fps < 50) {
                fpsCounter.style.color = 'orange';
            } else {
                fpsCounter.style.color = 'green';
            }
        }
    }

    // 获取当前性能状态
    getState() {
        return { ...this.stats };
    }

    // 重置统计数据
    reset() {
        this.frames = [];
        this.startTime = performance.now();
        this.stats = {
            fps: 0,
            avgFps: 0,
            minFps: Infinity,
            maxFps: 0,
            frameCount: 0,
            totalTime: 0,
            avgFrameTime: 0,
        };

        // 更新DOM
        this.updateDOM();
    }
}

// 创建单例实例
let monitorInstance = null;

export function getPerformanceMonitor() {
    if (!monitorInstance) {
        monitorInstance = new PerformanceMonitor();
    }
    return monitorInstance;
}

// 默认导出
export default PerformanceMonitor;
