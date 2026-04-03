import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const MainMenu = ({ onStartGame, onShowSettings, onShowLeaderboard, onGameModeChange, gameMode }) => {
    useEffect(() => {
        // 动画效果
        const title = document.querySelector('.main-menu-title');
        const buttons = document.querySelectorAll('.main-menu button');
        const modeButtons = document.querySelectorAll('.game-mode-option');

        gsap.fromTo(
            title,
            { y: -50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'back.out(1.7)' }
        );

        buttons.forEach((button, index) => {
            gsap.fromTo(
                button,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    delay: 0.3 + index * 0.1,
                    ease: 'power2.out',
                }
            );
        });

        modeButtons.forEach((button, index) => {
            gsap.fromTo(
                button,
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.4,
                    delay: 0.6 + index * 0.1,
                    ease: 'back.out(1.5)',
                }
            );
        });
    }, []);

    return (
        <div className="main-menu screen active">
            <div className="main-menu-content">
                <h1 className="main-menu-title">🐍 贪吃蛇游戏 🐍</h1>

                {/* 游戏模式选择 */}
                <div className="game-mode-selection">
                    <h3 className="mode-selection-title">选择游戏模式</h3>
                    <div className="game-mode-options">
                        <button
                            className={`game-mode-option ${gameMode === 'wallDeath' ? 'active' : ''}`}
                            onClick={() => onGameModeChange('wallDeath')}
                            aria-label="撞墙就死模式"
                        >
                            <div className="mode-icon">🧱</div>
                            <div className="mode-name">撞墙就死</div>
                            <div className="mode-description">撞到边界游戏结束</div>
                        </button>
                        <button
                            className={`game-mode-option ${gameMode === 'wallWrap' ? 'active' : ''}`}
                            onClick={() => onGameModeChange('wallWrap')}
                            aria-label="穿墙模式"
                        >
                            <div className="mode-icon">🚪</div>
                            <div className="mode-name">穿墙模式</div>
                            <div className="mode-description">穿过边界到达对面</div>
                        </button>
                    </div>
                </div>

                <div className="main-menu-buttons">
                    <button
                        className="btn-primary"
                        onClick={onStartGame}
                        aria-label="开始游戏"
                    >
                        <span className="button-text">开始游戏</span>
                        <span className="button-icon">▶</span>
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={onShowSettings}
                        aria-label="游戏设置"
                    >
                        <span className="button-text">游戏设置</span>
                        <span className="button-icon">⚙️</span>
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={onShowLeaderboard}
                        aria-label="排行榜"
                    >
                        <span className="button-text">排行榜</span>
                        <span className="button-icon">🏆</span>
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={() => window.close()}
                        aria-label="退出游戏"
                    >
                        <span className="button-text">退出游戏</span>
                        <span className="button-icon">🚪</span>
                    </button>
                </div>

                <div className="main-menu-info">
                    <p className="info-text">
                        使用 <strong>方向键</strong> 控制蛇的移动
                    </p>
                    <p className="info-text">
                        吃到食物得10分，撞到边界或身体游戏结束
                    </p>
                    <p className="info-text">
                        按 <strong>空格键</strong> 暂停/继续游戏
                    </p>
                </div>
            </div>

            {/* 背景装饰 */}
            <div className="background-decoration">
                <div className="decoration-circle circle-1"></div>
                <div className="decoration-circle circle-2"></div>
                <div className="decoration-circle circle-3"></div>
            </div>
        </div>
    );
};

export default MainMenu;
