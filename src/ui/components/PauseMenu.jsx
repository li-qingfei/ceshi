import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const PauseMenu = ({ onResume, onRestart, onSettings, onMainMenu }) => {
    useEffect(() => {
        // 动画效果
        const menu = document.querySelector('.pause-menu');
        const buttons = document.querySelectorAll('.pause-menu button');

        gsap.fromTo(
            menu,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
        );

        buttons.forEach((button, index) => {
            gsap.fromTo(
                button,
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    delay: 0.2 + index * 0.1,
                    ease: 'power2.out',
                }
            );
        });
    }, []);

    return (
        <div className="pause-menu screen active">
            <div className="pause-menu-content">
                <h2 className="pause-menu-title">游戏暂停</h2>

                <div className="pause-menu-buttons">
                    <button
                        className="btn-primary"
                        onClick={onResume}
                        aria-label="继续游戏"
                    >
                        <span className="button-text">继续游戏</span>
                        <span className="button-icon">▶</span>
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={onRestart}
                        aria-label="重新开始"
                    >
                        <span className="button-text">重新开始</span>
                        <span className="button-icon">🔄</span>
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={onSettings}
                        aria-label="游戏设置"
                    >
                        <span className="button-text">游戏设置</span>
                        <span className="button-icon">⚙️</span>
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

export default PauseMenu;
