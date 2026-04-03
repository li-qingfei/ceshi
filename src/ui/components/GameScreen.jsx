import React, { useState, useEffect, useCallback } from 'react';
import GameCanvas from './GameCanvas';
import GameEngine from '@/game/GameEngine';
import MainMenu from './MainMenu';
import PauseMenu from './PauseMenu';
import GameOverMenu from './GameOverMenu';
import SettingsMenu from './SettingsMenu';
import Leaderboard from './Leaderboard';

const GameScreen = () => {
    const [gameState, setGameState] = useState({
        screen: 'mainMenu', // mainMenu, game, pause, gameOver, settings, leaderboard
        score: 0,
        highScore: 0,
        foodCount: 0,
        totalTime: 0,
    });

    const [canvasReady, setCanvasReady] = useState(false);
    const [gameEngine, setGameEngine] = useState(null);
    const [gameMode, setGameMode] = useState('wallDeath'); // 默认撞墙就死模式

    // 游戏配置
    const canvasSize = { width: 600, height: 600 };

    // 处理游戏模式变化
    const handleGameModeChange = useCallback((mode) => {
        setGameMode(mode);
    }, []);

    // 处理画布准备好
    const handleCanvasReady = useCallback((canvas) => {
        const engine = new GameEngine(canvas, (newState) => {
            setGameState((prev) => ({
                ...prev,
                ...newState,
                screen: newState.isGameOver ? 'gameOver' : prev.screen,
            }));
        });
        setGameEngine(engine);
        setCanvasReady(true);
    }, []);

    // 键盘事件处理
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!canvasReady || !gameEngine) return;

            switch (e.code) {
                case 'ArrowUp':
                    e.preventDefault();
                    if (gameEngine.gameRunning && !gameEngine.gamePaused) {
                        gameEngine.setDirection(0, -1);
                    }
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    if (gameEngine.gameRunning && !gameEngine.gamePaused) {
                        gameEngine.setDirection(0, 1);
                    }
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    if (gameEngine.gameRunning && !gameEngine.gamePaused) {
                        gameEngine.setDirection(-1, 0);
                    }
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    if (gameEngine.gameRunning && !gameEngine.gamePaused) {
                        gameEngine.setDirection(1, 0);
                    }
                    break;
                case 'Space':
                    e.preventDefault();
                    if (gameState.screen === 'game') {
                        togglePause();
                    } else if (gameState.screen === 'mainMenu') {
                        startGame();
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [canvasReady, gameEngine, gameState.screen]);

    // 开始游戏
    const startGame = () => {
        if (!canvasReady || !gameEngine) return;
        gameEngine.setGameMode(gameMode);
        gameEngine.start();
        setGameState((prev) => ({ ...prev, screen: 'game' }));
    };

    // 暂停/继续游戏
    const togglePause = () => {
        if (!canvasReady || !gameEngine) return;
        gameEngine.togglePause();
        setGameState((prev) => ({
            ...prev,
            screen: prev.screen === 'game' ? 'pause' : 'game',
            gamePaused: !prev.gamePaused,
        }));
    };

    // 显示设置菜单
    const showSettings = () => {
        setGameState((prev) => ({ ...prev, screen: 'settings' }));
    };

    // 显示排行榜
    const showLeaderboard = () => {
        setGameState((prev) => ({ ...prev, screen: 'leaderboard' }));
    };

    // 返回主菜单
    const returnToMainMenu = () => {
        if (gameEngine && gameEngine.gameRunning) {
            clearInterval(gameEngine.gameLoop);
            gameEngine.gameRunning = false;
            gameEngine.stopBackgroundMusic();
        }
        setGameState((prev) => ({ ...prev, screen: 'mainMenu' }));
    };

    // 重新开始游戏
    const restartGame = () => {
        if (!canvasReady || !gameEngine) return;
        gameEngine.reset();
        gameEngine.start();
        setGameState((prev) => ({
            ...prev,
            screen: 'game',
            score: 0,
            foodCount: 0,
            totalTime: 0,
            isGameOver: false,
        }));
    };

    // 渲染对应屏幕
    const renderScreen = () => {
        switch (gameState.screen) {
            case 'mainMenu':
                return (
                    <>
                        <GameCanvas
                            canvasSize={canvasSize}
                            onCanvasReady={handleCanvasReady}
                        />
                        <MainMenu
                            onStartGame={startGame}
                            onShowSettings={showSettings}
                            onShowLeaderboard={showLeaderboard}
                            onGameModeChange={handleGameModeChange}
                            gameMode={gameMode}
                        />
                    </>
                );
            case 'game':
                return (
                    <>
                        <GameCanvas
                            canvasSize={canvasSize}
                            onCanvasReady={handleCanvasReady}
                        />
                        <div className="game-ui-overlay">
                            <div className="game-info">
                                <div className="score-display">
                                    <span className="score-label">分数:</span>
                                    <span className="score-value">{gameState.score}</span>
                                </div>
                                <div className="high-score-display">
                                    <span className="score-label">最高分:</span>
                                    <span className="score-value">{gameState.highScore}</span>
                                </div>
                            </div>
                            <div className="game-controls">
                                <button className="btn-pause" onClick={togglePause}>
                                    暂停
                                </button>
                            </div>
                        </div>
                    </>
                );
            case 'pause':
                return (
                    <>
                        <GameCanvas
                            canvasSize={canvasSize}
                            onCanvasReady={handleCanvasReady}
                        />
                        <PauseMenu
                            onResume={togglePause}
                            onRestart={restartGame}
                            onSettings={showSettings}
                            onMainMenu={returnToMainMenu}
                        />
                    </>
                );
            case 'gameOver':
                return (
                    <>
                        <GameCanvas
                            canvasSize={canvasSize}
                            onCanvasReady={handleCanvasReady}
                        />
                        <GameOverMenu
                            score={gameState.score}
                            highScore={gameState.highScore}
                            foodCount={gameState.foodCount}
                            totalTime={gameState.totalTime}
                            onRestart={restartGame}
                            onMainMenu={returnToMainMenu}
                        />
                    </>
                );
            case 'settings':
                return (
                    <SettingsMenu onBack={() => setGameState((prev) => ({ ...prev, screen: 'mainMenu' }))} />
                );
            case 'leaderboard':
                return (
                    <Leaderboard onBack={() => setGameState((prev) => ({ ...prev, screen: 'mainMenu' }))} />
                );
            default:
                return null;
        }
    };

    return (
        <div className="game-container">
            {renderScreen()}
        </div>
    );
};

export default GameScreen;
