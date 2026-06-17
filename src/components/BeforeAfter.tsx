"use client";

import { useState } from "react";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX, rect);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isDragging) {
      const rect = e.currentTarget.getBoundingClientRect();
      handleMove(e.clientX, rect);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div 
        className="relative aspect-[4/5] sm:aspect-video w-full overflow-hidden rounded-2xl border-2 border-gold/30 shadow-2xl select-none cursor-ew-resize"
        onTouchMove={handleTouchMove}
        onMouseMove={handleMouseMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {/* Imagem "Antes" - Fundo (Cabelo Castanho / Original) */}
        <div className="absolute inset-0 w-full h-full bg-neutral-900">
          <img 
            src="/antes.png" 
            alt="Cabelo Antes" 
            className="absolute inset-0 w-full h-full object-cover object-center"
            draggable="false"
          />
          <div className="absolute inset-0 bg-black/10" />
          <span className="absolute bottom-4 left-4 z-20 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-md text-xs font-semibold tracking-wider text-white border border-white/10 uppercase">
            Antes
          </span>
        </div>

        {/* Imagem "Depois" - Sobreposição (Loiro Platinado Dourado / Após Transformação) */}
        <div 
          className="absolute inset-0 w-full h-full bg-neutral-900 transition-all duration-75"
          style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
        >
          <img 
            src="/depois.png" 
            alt="Cabelo Depois" 
            className="absolute inset-0 w-full h-full object-cover object-center"
            draggable="false"
          />
          <div className="absolute inset-0 bg-black/5" />
          <span className="absolute bottom-4 right-4 z-20 bg-gold/90 text-black px-3.5 py-1.5 rounded-md text-xs font-bold tracking-wider uppercase border border-white/20">
            Depois
          </span>
        </div>

        {/* Barra de Arrastar e Handle */}
        <div 
          className="absolute top-0 bottom-0 w-[3px] bg-gold-light/95 shadow-[0_0_12px_rgba(232,201,122,0.9)] pointer-events-none z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Botão Central de Arrasto */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold border-2 border-white shadow-[0_0_15px_rgba(0,0,0,0.6)] flex items-center justify-center pointer-events-auto">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5 text-black">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
            </svg>
          </div>
        </div>

        {/* Range Input invisível por cima para facilitar o arrasto nativo em mobile */}
        <input 
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          aria-label="Controle de Antes e Depois"
        />
      </div>
    </div>
  );
}
