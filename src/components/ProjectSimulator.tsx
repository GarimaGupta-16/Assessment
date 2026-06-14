import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Lightbulb, Droplets, FlaskConical, Thermometer, Plus, Trash2, ShieldAlert } from 'lucide-react';

interface SimulatorProps {
  type: 'hydroponics' | 'algoviz' | 'spacetime';
}

export function ProjectSimulator({ type }: SimulatorProps) {
  // --- HYDROPONICS MONITOR STATES ---
  const [lights, setLights] = useState(true);
  const [watering, setWatering] = useState(false);
  const [moisture, setMoisture] = useState(72);
  const [temp, setTemp] = useState(24.2);
  const [ph, setPh] = useState(6.4);
  const [logs, setLogs] = useState<string[]>(['[09:00] System Boot Ok', '[09:02] Light schedule set: Light ON', '[11:45] Auto-regulated pH level to 6.4']);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 7)]);
  };

  const handleToggleLights = () => {
    setLights(!lights);
    addLog(`Lights toggled ${!lights ? 'ON' : 'OFF'} by user.`);
  };

  const handleWater = () => {
    if (watering) return;
    setWatering(true);
    addLog('Water pump activated. Feeding nutrient block.');
    let interval = setInterval(() => {
      setMoisture((m) => Math.min(m + 4, 95));
      setTemp((t) => Math.max(t - 0.1, 23.5));
    }, 400);

    setTimeout(() => {
      clearInterval(interval);
      setWatering(false);
      addLog('Water pump deactivated. Soil saturation stable.');
    }, 3000);
  };

  // Run natural environment dry-down for Hydroponics
  useEffect(() => {
    if (type !== 'hydroponics') return;
    const interval = setInterval(() => {
      setMoisture((m) => Math.max(m - 1, 45));
      setTemp((t) => {
        const offset = (Math.random() - 0.5) * 0.4;
        return parseFloat((t + offset).toFixed(1));
      });
    }, 7000);
    return () => clearInterval(interval);
  }, [type]);


  // --- ALGOVIZ STATES ---
  const [array, setArray] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [currentIdx, setCurrentIdx] = useState<number[]>([]);
  const [sortedIdx, setSortedIdx] = useState<number[]>([]);
  const [algoSpeed, setAlgoSpeed] = useState(150);

  const generateRandomArray = () => {
    const newArr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 85) + 15);
    setArray(newArr);
    setCurrentIdx([]);
    setSortedIdx([]);
    setSorting(false);
  };

  useEffect(() => {
    if (type === 'algoviz') {
      generateRandomArray();
    }
  }, [type]);

  const bubbleSort = async () => {
    if (sorting) return;
    setSorting(true);
    let arr = [...array];
    const n = arr.length;
    let swapped;
    
    for (let i = 0; i < n; i++) {
      swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        setCurrentIdx([j, j + 1]);
        await new Promise((resolve) => setTimeout(resolve, algoSpeed));
        
        if (arr[j] > arr[j + 1]) {
          const tempVal = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = tempVal;
          swapped = true;
          setArray([...arr]);
        }
      }
      setSortedIdx((prev) => [...prev, n - i - 1]);
      if (!swapped) break;
    }
    
    // Complete remaining as sorted
    const completed: number[] = Array.from({ length: n }, (_, i) => i);
    setSortedIdx(completed);
    setCurrentIdx([]);
    setSorting(false);
  };


  // --- SPACETIME MASS GRID CANVAS SIMULATOR ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [masses, setMasses] = useState<{ x: number; y: number; m: number; color: string }[]>([
    { x: 250, y: 150, m: 120, color: '#F5C518' } // Primary Black hole / Sun
  ]);
  const [massVal, setMassVal] = useState(120);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || type !== 'spacetime') return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Add new mass
    setMasses((prev) => [
      ...prev,
      { x, y, m: massVal, color: prev.length === 1 ? '#00D8FF' : '#FF007F' }
    ]);
  };

  const clearMasses = () => {
    setMasses([]);
  };

  useEffect(() => {
    if (type !== 'spacetime' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationId: number;
    const width = 500;
    const height = 300;
    canvas.width = width;
    canvas.height = height;

    const gridSize = 20;

    // Draw frame loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background space grids
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 0.5;

      // Render coordinates with warp
      for (let y = 10; y < height; y += gridSize) {
        ctx.beginPath();
        for (let x = 10; x <= width; x += gridSize / 4) {
          let warpedX = x;
          let warpedY = y;

          // Apply displacement towards mass points
          masses.forEach((mPoint) => {
            const dx = mPoint.x - x;
            const dy = mPoint.y - y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist > 15) {
              const force = (mPoint.m * 180) / (dist * dist + 800);
              const angle = Math.atan2(dy, dx);
              warpedX += Math.cos(angle) * force;
              warpedY += Math.sin(angle) * force;
            }
          });

          if (x === 10) ctx.moveTo(warpedX, warpedY);
          else ctx.lineTo(warpedX, warpedY);
        }
        ctx.stroke();
      }

      for (let x = 10; x < width; x += gridSize) {
        ctx.beginPath();
        for (let y = 10; y <= height; y += gridSize / 4) {
          let warpedX = x;
          let warpedY = y;

          masses.forEach((mPoint) => {
            const dx = mPoint.x - x;
            const dy = mPoint.y - y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist > 15) {
              const force = (mPoint.m * 180) / (dist * dist + 800);
              const angle = Math.atan2(dy, dx);
              warpedX += Math.cos(angle) * force;
              warpedY += Math.sin(angle) * force;
            }
          });

          if (y === 10) ctx.moveTo(warpedX, warpedY);
          else ctx.lineTo(warpedX, warpedY);
        }
        ctx.stroke();
      }

      // Draw the deep potential gravity wells
      masses.forEach((m) => {
        // Draw glow rings
        const grad = ctx.createRadialGradient(m.x, m.y, 2, m.x, m.y, m.m / 2 + 10);
        grad.addColorStop(0, m.color);
        grad.addColorStop(0.3, m.color + '44');
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.m / 2 + 10, 0, Math.PI * 2);
        ctx.fill();

        // Draw center body
        ctx.fillStyle = '#090D16';
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.m / 8 + 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [type, masses]);


  // --- MAIN RENDER INJECTOR ---
  if (type === 'hydroponics') {
    return (
      <div className="bg-[#0e1423] p-4 font-mono text-xs rounded-xl border border-brand-border">
        {/* Header Indicator */}
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-brand-border">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-white font-bold">HYDROPONIC DOCK #01</span>
          </div>
          <span className="text-brand-muted text-[10px]">VER: 4.2-ESP32-LIVE</span>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-brand-bg/80 p-2.5 rounded border border-brand-border/60">
            <div className="flex items-center justify-between mb-1 text-slate-400 text-[10px]">
              <span>SOIL SATURATION</span>
              <Droplets className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-lg font-bold text-white flex items-baseline gap-1">
              {moisture}%
              <span className="text-[9px] text-slate-500 font-normal">RH</span>
            </div>
            <div className="w-full bg-brand-border rounded-full h-1 mt-1.5 overflow-hidden">
              <div 
                className="bg-blue-400 h-full transition-all duration-300" 
                style={{ width: `${moisture}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-brand-bg/80 p-2.5 rounded border border-brand-border/60">
            <div className="flex items-center justify-between mb-1 text-slate-400 text-[10px]">
              <span>GROWTH LICHTS</span>
              <Lightbulb className={`w-3.5 h-3.5 ${lights ? 'text-brand-gold fill-brand-gold/30' : 'text-slate-600'}`} />
            </div>
            <div className={`text-lg font-bold ${lights ? 'text-brand-gold' : 'text-slate-500'}`}>
              {lights ? 'ACTIVE' : 'STANDBY'}
            </div>
            <div className="text-[9px] text-slate-500 mt-1">
              {lights ? '18 hours cycle' : 'Idle schedule'}
            </div>
          </div>

          <div className="bg-brand-bg/80 p-2.5 rounded border border-brand-border/60">
            <div className="flex items-center justify-between mb-1 text-slate-400 text-[10px]">
              <span>ACTIVE HEAT</span>
              <Thermometer className="w-3.5 h-3.5 text-orange-400" />
            </div>
            <div className="text-lg font-bold text-white">
              {temp}°C
            </div>
            <div className="text-[9px] text-slate-500 mt-1">
              Optimal: 22°C - 26°C
            </div>
          </div>

          <div className="bg-brand-bg/80 p-2.5 rounded border border-brand-border/60">
            <div className="flex items-center justify-between mb-1 text-slate-400 text-[10px]">
              <span>PH CHEMICAL</span>
              <FlaskConical className="w-3.5 h-3.5 text-pink-400" />
            </div>
            <div className="text-lg font-bold text-white">
              {ph} <span className="text-[9px] font-normal text-slate-500">pH</span>
            </div>
            <div className="text-[9px] text-slate-500 mt-1">
              Acidic index: Buffered
            </div>
          </div>
        </div>

        {/* Live Control Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button 
            type="button"
            onClick={handleToggleLights}
            className={`py-2 px-3 rounded flex items-center justify-center gap-1.5 font-bold transition-all active:scale-[0.97] border ${
              lights 
                ? 'bg-amber-500/10 border-amber-500 text-amber-400 hover:bg-amber-500/20' 
                : 'bg-brand-bg border-brand-border text-slate-400 hover:bg-brand-card'
            }`}
          >
            <Lightbulb size={12} />
            {lights ? 'Lights Off' : 'Lights On'}
          </button>
          
          <button 
            type="button"
            onClick={handleWater}
            disabled={watering}
            className={`py-2 px-3 rounded flex items-center justify-center gap-1.5 font-bold transition-all active:scale-[0.97] border ${
              watering 
                ? 'bg-blue-500/25 border-blue-400 text-blue-300 animate-pulse cursor-not-allowed' 
                : 'bg-blue-500/10 border-blue-500 text-blue-400 hover:bg-blue-500/20'
            }`}
          >
            <Droplets size={12} />
            {watering ? 'Watering...' : 'Irrigate'}
          </button>
        </div>

        {/* Dynamic Console Logger */}
        <div className="bg-black/40 rounded p-2 border border-brand-border text-[9px] text-slate-400 font-mono">
          <div className="text-slate-500 mb-1 border-b border-brand-border/30 pb-1 flex justify-between">
            <span>LIVE LOGGER CONSOLE</span>
            <span className="text-emerald-400">● SYSTEM COMM_ONLINE</span>
          </div>
          <div className="h-16 overflow-y-auto space-y-1">
            {logs.map((log, i) => (
              <div key={i} className="leading-snug">
                <span className="text-brand-gold font-bold">{log.slice(0, 9)}</span>
                <span className="text-slate-300">{log.slice(9)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'algoviz') {
    return (
      <div className="bg-[#0e1423] p-4 text-xs rounded-xl border border-brand-border">
        {/* Header Title */}
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-brand-border">
          <div className="flex items-center gap-1.5 text-blue-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <span>BUBBLE_SORT_SANDBOX</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono font-bold">15 COLUMNS</span>
        </div>

        {/* Visualizer Frame */}
        <div className="bg-brand-bg/80 h-32 rounded border border-brand-border/60 flex items-end justify-between px-3 pb-2 mb-4">
          {array.map((h, i) => {
            const isComparing = currentIdx.includes(i);
            const isSorted = sortedIdx.includes(i);
            
            let bgClass = 'bg-slate-600'; // Default
            if (isComparing) bgClass = 'bg-[#F5C518] animate-pulse'; // Selection
            else if (isSorted) bgClass = 'bg-[#00D8FF]'; // Corrected

            return (
              <div key={i} className="flex flex-col items-center flex-1 mx-0.5">
                <div 
                  className={`w-full ${bgClass} rounded-t transition-all duration-150 relative group`} 
                  style={{ height: `${h}px` }}
                >
                  {/* Tooltip tooltip bubble to show data count */}
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] rounded px-1 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                    {h}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls Panel */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center gap-2">
            <button 
              type="button"
              onClick={bubbleSort}
              disabled={sorting}
              className={`flex-1 py-2 rounded font-bold transition-all active:scale-95 flex items-center justify-center gap-1 ${
                sorting 
                  ? 'bg-slate-800 border border-slate-700 text-slate-500 cursor-not-allowed' 
                  : 'bg-primary-container text-on-primary-container hover:brightness-110'
              }`}
            >
              <Play size={12} className="fill-current" />
              Run Sort
            </button>

            <button 
              type="button"
              onClick={generateRandomArray}
              disabled={sorting}
              className="py-2 px-3 rounded bg-[#1E293B] hover:bg-brand-border border border-brand-border text-white font-bold transition-all active:scale-95 flex items-center gap-1"
              title="Shuffle"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          </div>

          {/* Speed settings slider */}
          <div className="flex justify-between items-center text-slate-500 font-mono text-[9px]">
            <span>SPEED: {algoSpeed}ms</span>
            <input 
              type="range"
              min="30"
              max="400"
              value={algoSpeed}
              onChange={(e) => setAlgoSpeed(Number(e.target.value))}
              disabled={sorting}
              className="w-1/2 accent-brand-gold"
            />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'spacetime') {
    return (
      <div className="bg-[#0e1423] p-4 text-xs rounded-xl border border-brand-border">
        {/* Header Indicator */}
        <div className="flex justify-between items-center mb-2 pb-2 border-b border-brand-border">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
            <span className="text-white font-mono uppercase">EP-COSMOS GRIDWELLS</span>
          </div>
          <span className="text-slate-500 font-mono text-[9px]">SOLAR MASS WARP</span>
        </div>

        {/* Instructions */}
        <div className="text-slate-400 font-sans text-[10px] mb-3 leading-tight flex items-start gap-1 justify-between">
          <span>Click anywhere in the sandbox below to deploy a new massive celestial point. Watch the coordinate grid bend!</span>
        </div>

        {/* Canvas Display */}
        <div className="relative bg-black rounded-lg overflow-hidden border border-brand-border/60 cursor-crosshair">
          <canvas 
            ref={canvasRef} 
            onClick={handleCanvasClick}
            className="w-full h-auto block block aspect-[5/3]" 
          />
          <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 rounded border border-brand-border text-[9px] font-mono text-brand-gold">
            POINTS IN COORD: {masses.length}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center gap-3 mt-3">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-[9px] text-slate-500 font-mono">WARPING MASS:</span>
            <input 
              type="range"
              min="40"
              max="240"
              value={massVal}
              onChange={(e) => setMassVal(Number(e.target.value))}
              className="accent-[#FF007F] flex-1"
            />
            <span className="text-brand-gold font-mono font-bold text-[10px] w-8 text-right">{massVal}</span>
          </div>

          <button 
            type="button"
            onClick={clearMasses}
            className="p-1 px-2 text-[10px] rounded bg-red-950/40 hover:bg-red-900/30 text-red-300 border border-red-800/80 font-bold flex items-center gap-1 transition-all"
            title="Wipe gravity wells"
          >
            <Trash2 size={10} />
            Reset
          </button>
        </div>
      </div>
    );
  }

  return null;
}
