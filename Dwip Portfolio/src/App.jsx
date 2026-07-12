import React, { useState, useEffect } from 'react';
import Home from './pages/Home';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text-custom selection:bg-violet-soft selection:text-violet">
      {/* Premium Mouse-Following Radial Glow Trail (Hidden on mobile to preserve performance) */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 opacity-70 hidden lg:block"
        style={{
          background: `
            radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(124, 92, 252, 0.05), transparent 80%),
            radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(45, 218, 176, 0.03), transparent 80%)
          `
        }}
      />
      
      {/* Portfolio Page Assembly */}
      <Home />
    </div>
  );
}

export default App;
export { App };
