import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';

const SettingsMenu = ({ onBack }) => {
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [musicEnabled, setMusicEnabled] = useState(true);
    const [soundVolume, setSoundVolume] = useState(70);
    const [musicVolume, setMusicVolume] = useState(50);
    const [difficulty, setDifficulty] = useState('normal');
    const [gameSpeed, setGameSpeed] = useState(10);

    useEffect(() => {
        // 动画效果
        const menu = document.querySelector('.settings-menu');
        const inputs = document.querySelectorAll('.settings-menu input, .settings-menu select');

        gsap.fromTo(
            menu,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
        );

        inputs.forEach((input, index) => {
            gsap.fromTo(
                input,
                { x: -20, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.5,
                    delay: 0.2 + index * 0.1,
                    ease: 'power2.out',
                }
            );
        });
    }, []);

    const handleSaveSettings = () => {
        // 保存设置到本地存储
        localStorage.setItem('snakeSettings', JSON.stringify({
            soundEnabled,
            musicEnabled,
            soundVolume,
            musicVolume,
            difficulty,
            gameSpeed,
        }));
        onBack();
    };

    const handleResetSettings = () => {
        setSoundEnabled(true);
        setMusicEnabled(true);
        setSoundVolume(70);
        setMusicVolume(50);
        setDifficulty('normal');
        setGameSpeed(10);
    };

    return (
        <div className="settings-menu screen active">
            <div className="settings-menu-content">
                <h2 className="settings-menu-title">游戏设置</h2>

                <div className="settings-container">
                    {/* 音频设置 */}
                    <div className="settings-section">
                        <h3 className="section-title">音频设置</h3>
                        <div className="setting-item">
                            <label className="setting-label">
                                <input
                                    type="checkbox"
                                    checked={soundEnabled}
                                    onChange={(e) => setSoundEnabled(e.target.checked)}
                                    className="setting-checkbox"
                                />
                                音效
                            </label>
                        </div>
                        <div className="setting-item">
                            <label className="setting-label">
                                <input
                                    type="checkbox"
                                    checked={musicEnabled}
                                    onChange={(e) => setMusicEnabled(e.target.checked)}
                                    className="setting-checkbox"
                                />
                                背景音乐
                            </label>
                        </div>
                        <div className="setting-item">
                            <label className="setting-label">
                                音效音量:
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={soundVolume}
                                    onChange={(e) => setSoundVolume(parseInt(e.target.value))}
                                    disabled={!soundEnabled}
                                    className="setting-slider"
                                />
                                <span className="slider-value">{soundVolume}%</span>
                            </label>
                        </div>
                        <div className="setting-item">
                            <label className="setting-label">
                                音乐音量:
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={musicVolume}
                                    onChange={(e) => setMusicVolume(parseInt(e.target.value))}
                                    disabled={!musicEnabled}
                                    className="setting-slider"
                                />
                                <span className="slider-value">{musicVolume}%</span>
                            </label>
                        </div>
                    </div>

                    {/* 游戏设置 */}
                    <div className="settings-section">
                        <h3 className="section-title">游戏设置</h3>
                        <div className="setting-item">
                            <label className="setting-label">
                                难度:
                                <select
                                    value={difficulty}
                                    onChange={(e) => setDifficulty(e.target.value)}
                                    className="setting-select"
                                >
                                    <option value="easy">简单</option>
                                    <option value="normal">正常</option>
                                    <option value="hard">困难</option>
                                    <option value="expert">专家</option>
                                </select>
                            </label>
                        </div>
                        <div className="setting-item">
                            <label className="setting-label">
                                游戏速度:
                                <input
                                    type="range"
                                    min="5"
                                    max="20"
                                    value={gameSpeed}
                                    onChange={(e) => setGameSpeed(parseInt(e.target.value))}
                                    className="setting-slider"
                                />
                                <span className="slider-value">{gameSpeed}</span>
                            </label>
                        </div>
                    </div>

                    {/* 控制按钮 */}
                    <div className="settings-buttons">
                        <button className="btn-primary" onClick={handleSaveSettings}>
                            保存设置
                        </button>
                        <button className="btn-secondary" onClick={handleResetSettings}>
                            重置为默认
                        </button>
                        <button className="btn-secondary" onClick={onBack}>
                            返回
                        </button>
                    </div>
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

export default SettingsMenu;
