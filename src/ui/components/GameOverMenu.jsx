import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const GameOverMenu = ({ score, highScore, foodCount, totalTime, onRestart, onMainMenu }) => {
    useEffect(() => {
        // 动画效果
        const menu = document.querySelector('.game-over-menu');
        const title = document.querySelector('.game-over-title');
        const buttons = document.querySelectorAll('.game-over-menu button');

        gsap.fromTo(
            menu,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
        );

        gsap.fromTo(
            title,
            { y: -30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'back.out(1.7)' }
        );

        buttons.forEach((button, index) => {
            gsap.fromTo(
                button,
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    delay: 0.6 + index * 0.1,
                    ease: 'power2.out',
                }
            );
        });
    }, []);

    return (
        <div className="game-over-menu screen active">
            <div className="game-over-menu-content">
                <h2 className="game-over-title">游戏结束!</h2>

                <div className="game-stats">
                    <div className="stat-item">
                        <label>最终分数:</label>
                        <span className="stat-value">{score}</span>
                    </div>
                    <div className="stat-item">
                        <label>最高分:</label>
                        <span className="stat-value">{highScore}</span>
                    </div>
                    <div className="stat-item">
                        <label>吃到食物:</label>
                        <span className="stat-value">{foodCount}</span>
                    </div>
                    <div className="stat-item">
                        <label>游戏时间:</label>
                        <span className="stat-value">
                            {Math.floor(totalTime / 60)}分{totalTime % 60}秒
                        </span>
                    </div>
                </div>

                <div className="game-over-buttons">
                    <button
                        className="btn-primary"
                        onClick={onRestart}
                        aria-label="重新开始"
                    >
                        <span className="button-text">重新开始</span>
                        <span className="button-icon">🔄</span>
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={onMainMenu}
                        aria-label="返回主菜单"
                    >
                        <span className="button-text">返回主菜单</span>
                        <span className="button-icon">🏠</span>
                    </button>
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

export default GameOverMenu;
