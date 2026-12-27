'use client';

import React, { useEffect, useRef } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソ0123456789{}<>/=;';
const FONT_SIZE = 16;
const FRAME_MS = 50;
const DURATION_MS = 7000;

export default function MatrixRain({ onEnd }: { onEnd: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onEndRef = useRef(onEnd);

  useEffect(() => {
    onEndRef.current = onEnd;
  }, [onEnd]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const rows = canvas.height / FONT_SIZE;
    const drops = Array.from({ length: Math.ceil(canvas.width / FONT_SIZE) }, () => Math.floor(-Math.random() * rows));
    context.fillStyle = '#05070a';
    context.fillRect(0, 0, canvas.width, canvas.height);

    const interval = window.setInterval(() => {
      context.fillStyle = 'rgba(5, 7, 10, 0.1)';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#00ff88';
      context.font = `${FONT_SIZE}px monospace`;
      drops.forEach((row, column) => {
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        context.fillText(glyph, column * FONT_SIZE, row * FONT_SIZE);
        drops[column] = row > rows && Math.random() > 0.95 ? 0 : row + 1;
      });
    }, FRAME_MS);
    const timeout = window.setTimeout(() => onEndRef.current(), DURATION_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <button type="button" onClick={onEnd} aria-label="Arrêter l'animation" className="absolute inset-0 w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </button>
  );
}
