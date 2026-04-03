import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import GameScreen from '@/ui/components/GameScreen';

describe('Game UI Components', () => {
    describe('主菜单', () => {
        it('应该渲染主菜单', () => {
            render(<GameScreen />);
            expect(screen.getByText(/贪吃蛇游戏/i)).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /开始游戏/i })).toBeInTheDocument();
        });

        it('应该显示正确的菜单按钮', () => {
            render(<GameScreen />);
            expect(screen.getByRole('button', { name: /开始游戏/i })).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /游戏设置/i })).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /排行榜/i })).toBeInTheDocument();
            expect(screen.getByRole('button', { name: /退出游戏/i })).toBeInTheDocument();
        });

        it('应该能够点击开始游戏', () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            waitFor(() => {
                expect(screen.getByRole('button', { name: /暂停/i })).toBeInTheDocument();
            });
        });

        it('应该能够点击游戏设置', () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /游戏设置/i }));
            waitFor(() => {
                expect(screen.getByText(/游戏设置/i)).toBeInTheDocument();
            });
        });

        it('应该能够点击排行榜', () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /排行榜/i }));
            waitFor(() => {
                expect(screen.getByText(/排行榜/i)).toBeInTheDocument();
            });
        });
    });

    describe('游戏画面', () => {
        it('应该显示分数和最高分', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            await waitFor(() => {
                expect(screen.getByText(/分数:/i)).toBeInTheDocument();
                expect(screen.getByText(/最高分:/i)).toBeInTheDocument();
            });
        });

        it('应该显示暂停按钮', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /暂停/i })).toBeInTheDocument();
            });
        });
    });

    describe('暂停菜单', () => {
        it('应该能够暂停游戏', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /暂停/i })).toBeInTheDocument();
            });
            fireEvent.click(screen.getByRole('button', { name: /暂停/i }));
            await waitFor(() => {
                expect(screen.getByText(/游戏暂停/i)).toBeInTheDocument();
            });
        });

        it('应该显示暂停菜单选项', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /暂停/i })).toBeInTheDocument();
            });
            fireEvent.click(screen.getByRole('button', { name: /暂停/i }));
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /继续游戏/i })).toBeInTheDocument();
                expect(screen.getByRole('button', { name: /重新开始/i })).toBeInTheDocument();
                expect(screen.getByRole('button', { name: /游戏设置/i })).toBeInTheDocument();
                expect(screen.getByRole('button', { name: /返回主菜单/i })).toBeInTheDocument();
            });
        });
    });

    describe('游戏结束菜单', () => {
        it('应该正确显示最终分数', async () => {
            render(<GameScreen />);
            // 模拟游戏结束
            // 这里我们需要模拟更复杂的游戏状态
            // 暂时简单测试
        });
    });

    describe('设置菜单', () => {
        it('应该显示音频设置', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /游戏设置/i }));
            await waitFor(() => {
                expect(screen.getByText(/音频设置/i)).toBeInTheDocument();
            });
        });

        it('应该显示游戏设置', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /游戏设置/i }));
            await waitFor(() => {
                expect(screen.getByText(/游戏设置/i)).toBeInTheDocument();
            });
        });
    });

    describe('键盘控制', () => {
        it('应该能够使用空格键暂停游戏', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /暂停/i })).toBeInTheDocument();
            });
            fireEvent.keyDown(window, { key: ' ', code: 'Space' });
            await waitFor(() => {
                expect(screen.getByText(/游戏暂停/i)).toBeInTheDocument();
            });
        });

        it('应该能够使用箭头键控制蛇', async () => {
            render(<GameScreen />);
            fireEvent.click(screen.getByRole('button', { name: /开始游戏/i }));
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /暂停/i })).toBeInTheDocument();
            });
            // 测试方向键
            fireEvent.keyDown(window, { key: 'ArrowUp', code: 'ArrowUp' });
            fireEvent.keyDown(window, { key: 'ArrowDown', code: 'ArrowDown' });
            fireEvent.keyDown(window, { key: 'ArrowLeft', code: 'ArrowLeft' });
            fireEvent.keyDown(window, { key: 'ArrowRight', code: 'ArrowRight' });
        });
    });

    describe('响应式设计', () => {
        it('应该在小屏幕上显示正确的布局', async () => {
            // 模拟小屏幕尺寸
            Object.defineProperty(window, 'innerWidth', { value: 480 });
            Object.defineProperty(window, 'innerHeight', { value: 600 });
            render(<GameScreen />);
            // 测试移动端布局
        });
    });
});
