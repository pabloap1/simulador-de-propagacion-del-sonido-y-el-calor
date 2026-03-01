import React, { useState, useEffect, useRef, useCallback } from 'react';

// Constantes del Grid
const GRID_SIZE = 128; // Resolución del simulador
const ALPHA_DEFAULT = 0.5; // Coeficiente de difusión
const C_DEFAULT = 0.5; // Velocidad de onda
const DT = 0.1;
const DX = 1.0;

type EquationType = 'HEAT' | 'WAVE';

const App: React.FC = () => {
  const [equation, setEquation] = useState<EquationType>('HEAT');
  const [isPlaying, setIsPlaying] = useState(true);
  const [alpha, setAlpha] = useState(ALPHA_DEFAULT);
  const [waveSpeed, setWaveSpeed] = useState(C_DEFAULT);
  const [isDrawing, setIsDrawing] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Buffers para el estado de la PDE
  // u: estado actual, uPrev: estado anterior (para Wave Equation), uNew: siguiente estado
  const u = useRef(new Float32Array(GRID_SIZE * GRID_SIZE));
  const uPrev = useRef(new Float32Array(GRID_SIZE * GRID_SIZE));
  const uNew = useRef(new Float32Array(GRID_SIZE * GRID_SIZE));

  // Inicializar buffers
  useEffect(() => {
    u.current.fill(0);
    uPrev.current.fill(0);
    uNew.current.fill(0);
    
    // Crear una condición inicial (un pulso en el centro)
    const mid = GRID_SIZE / 2;
    for (let i = -5; i < 5; i++) {
      for (let j = -5; j < 5; j++) {
        const idx = (Math.floor(mid + i)) * GRID_SIZE + (Math.floor(mid + j));
        u.current[idx] = 1.0;
        uPrev.current[idx] = 1.0;
      }
    }
  }, []);

  // Paso de integración (Diferencias Finitas)
  const step = useCallback(() => {
    const curU = u.current;
    const preU = uPrev.current;
    const nextU = uNew.current;

    for (let y = 1; y < GRID_SIZE - 1; y++) {
      for (let x = 1; x < GRID_SIZE - 1; x++) {
        const idx = y * GRID_SIZE + x;
        
        // Laplaciano discreto (5 puntos)
        const laplacian = (
          curU[idx + 1] + 
          curU[idx - 1] + 
          curU[idx + GRID_SIZE] + 
          curU[idx - GRID_SIZE] - 
          4 * curU[idx]
        ) / (DX * DX);

        if (equation === 'HEAT') {
          // Ecuación del Calor: u_t = alpha * laplacian
          nextU[idx] = curU[idx] + alpha * DT * laplacian;
        } else {
          // Ecuación de Onda: u_tt = c^2 * laplacian
          // u_next = 2*u - u_prev + c^2 * dt^2 * laplacian
          nextU[idx] = 2 * curU[idx] - preU[idx] + (waveSpeed * waveSpeed) * (DT * DT) * laplacian;
          // Amortiguamiento suave
          nextU[idx] *= 0.995;
        }
      }
    }

    // Actualizar buffers (Swap)
    preU.set(curU);
    curU.set(nextU);
  }, [equation, alpha, waveSpeed]);

  // Renderizado en Canvas
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.createImageData(GRID_SIZE, GRID_SIZE);
    const data = imageData.data;
    const curU = u.current;

    for (let i = 0; i < curU.length; i++) {
      const val = curU[i];
      const pixelIdx = i * 4;
      
      // Mapeo de color: Azul (frío/negativo) -> Negro (cero) -> Rojo (caliente/positivo)
      if (val >= 0) {
        data[pixelIdx] = Math.min(255, val * 255); // R
        data[pixelIdx + 1] = 0; // G
        data[pixelIdx + 2] = 0; // B
      } else {
        data[pixelIdx] = 0; // R
        data[pixelIdx + 1] = 0; // G
        data[pixelIdx + 2] = Math.min(255, -val * 255); // B
      }
      data[pixelIdx + 3] = 255; // Alpha
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  // Loop de simulación
  useEffect(() => {
    let frameId: number;
    const loop = () => {
      if (isPlaying) {
        step();
      }
      render();
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, step, render]);

  // Interacción con Mouse
  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing && e.type !== 'touchmove') return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    const x = Math.floor(((clientX - rect.left) / rect.width) * GRID_SIZE);
    const y = Math.floor(((clientY - rect.top) / rect.height) * GRID_SIZE);

    if (x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE) {
      const idx = y * GRID_SIZE + x;
      u.current[idx] = 1.0;
      if (equation === 'WAVE') uPrev.current[idx] = 1.0;
    }
  };

  return (
    <div className="container">
      <header>
        <h1>PDE Solver</h1>
        <p>Calculadora Diferencial de Derivadas Parciales</p>
      </header>

      <main>
        <div className="canvas-wrapper">
          <canvas
            ref={canvasRef}
            width={GRID_SIZE}
            height={GRID_SIZE}
            onMouseDown={() => setIsDrawing(true)}
            onMouseUp={() => setIsDrawing(false)}
            onMouseLeave={() => setIsDrawing(false)}
            onMouseMove={handleInteraction}
            onTouchMove={handleInteraction}
          />
          <div className="instructions">
            Dibuja en el grid para añadir perturbaciones
          </div>
        </div>

        <aside className="controls">
          <section>
            <h3>Ecuación</h3>
            <div className="btn-group">
              <button 
                className={equation === 'HEAT' ? 'active' : ''} 
                onClick={() => setEquation('HEAT')}
              >
                Difusión (Calor)
              </button>
              <button 
                className={equation === 'WAVE' ? 'active' : ''} 
                onClick={() => setEquation('WAVE')}
              >
                Onda (Propagación)
              </button>
            </div>
          </section>

          <section>
            <h3>Parámetros</h3>
            {equation === 'HEAT' ? (
              <div className="control-item">
                <label>Difusividad (α): {alpha.toFixed(2)}</label>
                <input 
                  type="range" min="0.01" max="1.0" step="0.01" 
                  value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} 
                />
              </div>
            ) : (
              <div className="control-item">
                <label>Velocidad (c): {waveSpeed.toFixed(2)}</label>
                <input 
                  type="range" min="0.1" max="1.0" step="0.05" 
                  value={waveSpeed} onChange={(e) => setWaveSpeed(parseFloat(e.target.value))} 
                />
              </div>
            )}
          </section>

          <section>
            <h3>Estado</h3>
            <button onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? 'Pausar' : 'Continuar'}
            </button>
            <button onClick={() => {
              u.current.fill(0);
              uPrev.current.fill(0);
              uNew.current.fill(0);
            }}>
              Limpiar Todo
            </button>
          </section>
        </aside>
      </main>

      <footer>
        <p>Usa diferencias finitas explícitas en un grid de {GRID_SIZE}x{GRID_SIZE}</p>
      </footer>
    </div>
  );
};

export default App;
