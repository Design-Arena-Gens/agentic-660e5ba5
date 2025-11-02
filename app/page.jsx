'use client';
import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const [rolling, setRolling] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onEnd = () => setRolling(false);
    el.addEventListener('animationend', onEnd);
    return () => el.removeEventListener('animationend', onEnd);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key && e.key.toLowerCase() === 'r') setRolling(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="page">
      <div ref={containerRef} className={`viewport ${rolling ? 'roll' : ''}`}>
        <h1 className="title">?????? ?????</h1>
        <p className="subtitle">????? ?????? ??? ??????? R</p>
        <button className="btn" onClick={() => setRolling(true)}>??????? ?????</button>
        <footer className="footer">agentic-660e5ba5</footer>
      </div>
    </main>
  );
}
