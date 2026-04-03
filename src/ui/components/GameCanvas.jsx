import React, { useEffect, useRef } from 'react';

const GameCanvas = ({ canvasSize, onCanvasReady }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (canvasRef.current && onCanvasReady) {
            onCanvasReady(canvasRef.current);
        }
    }, [onCanvasReady]);

    return (
        <div className="game-canvas-container">
            <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                className="game-canvas"
            />
        </div>
    );
};

export default GameCanvas;
