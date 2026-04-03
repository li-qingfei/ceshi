import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './assets/css/index.css';

// 初始化应用
const root = ReactDOM.createRoot(document.getElementById('root'));

// 模拟加载过程
setTimeout(() => {
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}, 1500); // 1.5秒延迟，显示加载动画

// 隐藏加载屏幕
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.transition = 'opacity 0.5s ease-out';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 1000);
});
