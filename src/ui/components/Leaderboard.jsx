import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';

const Leaderboard = ({ onBack }) => {
    const [scores, setScores] = useState([]);

    useEffect(() => {
        // 加载排行榜数据
        const savedScores = localStorage.getItem('snakeScores');
        if (savedScores) {
            const parsedScores = JSON.parse(savedScores).sort((a, b) => b.score - a.score);
            setScores(parsedScores.slice(0, 10)); // 只显示前10名
        }

        // 动画效果
        const menu = document.querySelector('.leaderboard');
        const items = document.querySelectorAll('.leaderboard-item');

        gsap.fromTo(
            menu,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
        );

        items.forEach((item, index) => {
            gsap.fromTo(
                item,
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

    const handleClearScores = () => {
        if (confirm('确定要清空排行榜吗？')) {
            localStorage.removeItem('snakeScores');
            setScores([]);
        }
    };

    return (
        <div className="leaderboard screen active">
            <div className="leaderboard-content">
                <h2 className="leaderboard-title">排行榜</h2>

                <div className="leaderboard-container">
                    <div className="leaderboard-header">
                        <div className="leaderboard-col rank">排名</div>
                        <div className="leaderboard-col score">分数</div>
                        <div className="leaderboard-col date">日期</div>
                        <div className="leaderboard-col time">时间</div>
                    </div>

                    {scores.length > 0 ? (
                        <div className="leaderboard-list">
                            {scores.map((score, index) => (
                                <div key={index} className="leaderboard-item">
                                    <div className="leaderboard-col rank">
                                        <span className={`rank-badge rank-${index + 1}`}>
                                            {index + 1}
                                        </span>
                                    </div>
                                    <div className="leaderboard-col score">{score.score}</div>
                                    <div className="leaderboard-col date">{score.date}</div>
                                    <div className="leaderboard-col time">
                                        {Math.floor(score.time / 60)}分{score.time % 60}秒
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="leaderboard-empty">
                            <p>暂无成绩，请开始游戏！</p>
                        </div>
                    )}
                </div>

                <div className="leaderboard-controls">
                    {scores.length > 0 && (
                        <button className="btn-secondary" onClick={handleClearScores}>
                            清空排行榜
                        </button>
                    )}
                    <button className="btn-primary" onClick={onBack}>
                        返回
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

export default Leaderboard;
