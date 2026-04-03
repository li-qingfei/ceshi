class ResponsiveDesign {
    constructor(options = {}) {
        this.defaultOptions = {
            breakpoints: {
                sm: 480,
                md: 768,
                lg: 1024,
                xl: 1440,
            },
            canvasBaseSize: {
                width: 600,
                height: 400,
            },
            scaleFactor: 0.9,
            minScale: 0.5,
            maxScale: 1.2,
        };

        this.options = { ...this.defaultOptions, ...options };
        this.currentBreakpoint = this.getBreakpoint();
        this.currentCanvasSize = this.calculateCanvasSize();

        // 监听窗口大小变化
        this.setupEventListeners();
    }

    // 获取当前断点
    getBreakpoint() {
        const width = window.innerWidth;
        const { breakpoints } = this.options;

        if (width < breakpoints.sm) return 'xs';
        if (width < breakpoints.md) return 'sm';
        if (width < breakpoints.lg) return 'md';
        if (width < breakpoints.xl) return 'lg';
        return 'xl';
    }

    // 计算画布大小
    calculateCanvasSize() {
        const { canvasBaseSize, scaleFactor, minScale, maxScale } = this.options;
        const { sm, md, lg, xl } = this.options.breakpoints;
        const { innerWidth: width, innerHeight: height } = window;

        // 计算可用空间（考虑安全边界）
        const safeWidth = width * scaleFactor;
        const safeHeight = height * scaleFactor;

        // 计算缩放比例，保持原始宽高比
        const widthRatio = safeWidth / canvasBaseSize.width;
        const heightRatio = safeHeight / canvasBaseSize.height;
        const scale = Math.min(widthRatio, heightRatio);

        // 限制缩放范围
        const clampedScale = Math.max(minScale, Math.min(maxScale, scale));

        return {
            width: Math.floor(canvasBaseSize.width * clampedScale),
            height: Math.floor(canvasBaseSize.height * clampedScale),
            scale: clampedScale,
        };
    }

    // 监听窗口大小变化
    setupEventListeners() {
        this.handleResize = this.handleResize.bind(this);
        window.addEventListener('resize', this.debounce(this.handleResize, 250));
    }

    // 窗口大小变化处理
    handleResize() {
        const newBreakpoint = this.getBreakpoint();
        const newCanvasSize = this.calculateCanvasSize();

        if (newBreakpoint !== this.currentBreakpoint ||
            newCanvasSize.width !== this.currentCanvasSize.width ||
            newCanvasSize.height !== this.currentCanvasSize.height) {

            this.currentBreakpoint = newBreakpoint;
            this.currentCanvasSize = newCanvasSize;

            // 触发响应式变化事件
            this.triggerResponsiveChange();
        }
    }

    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // 触发响应式变化事件
    triggerResponsiveChange() {
        const event = new CustomEvent('responsiveChange', {
            detail: {
                breakpoint: this.currentBreakpoint,
                canvasSize: this.currentCanvasSize,
                scale: this.currentCanvasSize.scale,
            },
        });
        window.dispatchEvent(event);
    }

    // 监听响应式变化
    onResponsiveChange(callback) {
        const handleEvent = (e) => {
            callback(e.detail);
        };

        window.addEventListener('responsiveChange', handleEvent);

        // 立即执行一次，提供当前状态
        callback({
            breakpoint: this.currentBreakpoint,
            canvasSize: this.currentCanvasSize,
            scale: this.currentCanvasSize.scale,
        });

        // 返回移除事件监听的方法
        return () => {
            window.removeEventListener('responsiveChange', handleEvent);
        };
    }

    // 销毁实例
    destroy() {
        window.removeEventListener('resize', this.handleResize);
    }

    // 获取当前状态
    getCurrentState() {
        return {
            breakpoint: this.currentBreakpoint,
            canvasSize: this.currentCanvasSize,
            scale: this.currentCanvasSize.scale,
        };
    }

    // 获取适合当前断点的字体大小
    getFontSize(baseSize) {
        const scale = this.currentCanvasSize.scale;
        const size = baseSize * scale;

        // 根据断点调整
        if (this.currentBreakpoint === 'xs') {
            return Math.max(10, Math.min(18, size));
        } else if (this.currentBreakpoint === 'sm') {
            return Math.max(12, Math.min(20, size));
        } else if (this.currentBreakpoint === 'md') {
            return Math.max(14, Math.min(24, size));
        } else {
            return Math.max(16, Math.min(30, size));
        }
    }

    // 计算响应式间距
    getResponsiveSpacing(baseSpacing) {
        const scale = this.currentCanvasSize.scale;
        const spacing = baseSpacing * scale;

        if (this.currentBreakpoint === 'xs') {
            return Math.max(8, Math.min(12, spacing));
        } else if (this.currentBreakpoint === 'sm') {
            return Math.max(10, Math.min(15, spacing));
        } else if (this.currentBreakpoint === 'md') {
            return Math.max(12, Math.min(18, spacing));
        } else {
            return Math.max(15, Math.min(24, spacing));
        }
    }
}

// 创建单例实例
let responsiveInstance = null;

export function getResponsiveDesign(options = {}) {
    if (!responsiveInstance) {
        responsiveInstance = new ResponsiveDesign(options);
    }
    return responsiveInstance;
}

// 默认导出
export default ResponsiveDesign;
