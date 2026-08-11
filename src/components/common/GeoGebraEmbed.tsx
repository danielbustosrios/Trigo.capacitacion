import React, { useState, useEffect, useRef } from 'react';
import { Sliders, RotateCw, Play, Info, Eye } from 'lucide-react';

interface GeoGebraEmbedProps {
  type?: 'unit_circle' | 'function_grapher' | 'triangle_solver' | 'general';
  title?: string;
  initialAngleDeg?: number;
}

export const GeoGebraEmbed: React.FC<GeoGebraEmbedProps> = ({
  type = 'unit_circle',
  title,
  initialAngleDeg = 45
}) => {
  const [activeTab, setActiveTab] = useState<'canvas' | 'geogebra'>('canvas');
  
  // Unit circle state
  const [angleDeg, setAngleDeg] = useState(initialAngleDeg);
  
  // Function grapher state: y = A * sin(B * x - C) + D
  const [amplitude, setAmplitude] = useState(1);
  const [frequency, setFrequency] = useState(1);
  const [phaseShift, setPhaseShift] = useState(0);
  const [verticalShift, setVerticalShift] = useState(0);
  const [funcType, setFuncType] = useState<'sin' | 'cos' | 'tan'>('sin');

  // Triangle solver state
  const [sideA, setSideA] = useState(6);
  const [sideB, setSideB] = useState(8);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Draw Interactive Unit Circle Canvas
  useEffect(() => {
    if (activeTab !== 'canvas' || type !== 'unit_circle') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.35;

    ctx.clearRect(0, 0, width, height);

    // Background grid & Axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy); ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0); ctx.lineTo(cx, height);
    ctx.stroke();

    // Unit Circle
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.stroke();

    // Angle calculation
    const rad = (angleDeg * Math.PI) / 180;
    const px = cx + radius * Math.cos(rad);
    const py = cy - radius * Math.sin(rad); // invert Y for canvas

    // Filled angle sector
    ctx.fillStyle = 'rgba(59, 130, 246, 0.15)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius * 0.3, 0, -rad, true);
    ctx.closePath();
    ctx.fill();

    // Cosine line (adjacent / horizontal - red)
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.stroke();

    // Sine line (opposite / vertical - green)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Radius (hypotenuse - blue)
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Point P
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, 2 * Math.PI);
    ctx.fill();

    // Labels
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`P(${Math.cos(rad).toFixed(2)}, ${Math.sin(rad).toFixed(2)})`, px + 10, py - 10);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`cos = ${Math.cos(rad).toFixed(2)}`, (cx + px) / 2 - 20, cy + 18);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`sin = ${Math.sin(rad).toFixed(2)}`, px + 8, (cy + py) / 2);
  }, [activeTab, type, angleDeg]);

  // Draw Interactive Function Grapher Canvas
  useEffect(() => {
    if (activeTab !== 'canvas' || type !== 'function_grapher') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;

    ctx.clearRect(0, 0, width, height);

    // Axes
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, cy - verticalShift * 25); ctx.lineTo(width, cy - verticalShift * 25);
    ctx.moveTo(cx, 0); ctx.lineTo(cx, height);
    ctx.stroke();

    // Draw Function
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 3;
    ctx.beginPath();

    const scaleX = 40; // 40px = 1 rad
    const scaleY = 30; // 30px = 1 unit

    let started = false;
    for (let px = 0; px <= width; px += 2) {
      const x = (px - cx) / scaleX;
      let y = 0;
      if (funcType === 'sin') {
        y = amplitude * Math.sin(frequency * x - phaseShift) + verticalShift;
      } else if (funcType === 'cos') {
        y = amplitude * Math.cos(frequency * x - phaseShift) + verticalShift;
      } else {
        y = amplitude * Math.tan(frequency * x - phaseShift) + verticalShift;
        if (Math.abs(y) > 10) {
          started = false;
          continue;
        }
      }

      const py = cy - y * scaleY;
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
  }, [activeTab, type, amplitude, frequency, phaseShift, verticalShift, funcType]);

  // Draw Triangle Solver Canvas
  useEffect(() => {
    if (activeTab !== 'canvas' || type !== 'triangle_solver') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const margin = 50;
    const maxSide = Math.max(sideA, sideB);
    const scale = Math.min((width - 2 * margin) / maxSide, (height - 2 * margin) / maxSide);

    const x0 = margin;
    const y0 = height - margin;
    const x1 = x0 + sideB * scale; // Base (side b)
    const y1 = y0;
    const x2 = x0 + sideB * scale; // Right vertex
    const y2 = y0 - sideA * scale; // Top vertex (side a)

    // Draw Triangle
    ctx.strokeStyle = '#2563eb';
    ctx.fillStyle = 'rgba(37, 99, 235, 0.1)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();

    // Right angle square
    const sq = 12;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1 - sq, y1);
    ctx.lineTo(x1 - sq, y1 - sq);
    ctx.lineTo(x1, y1 - sq);
    ctx.stroke();

    // Calculate Hypotenuse & Angles
    const hyp = Math.sqrt(sideA * sideA + sideB * sideB);
    const alphaRad = Math.atan(sideA / sideB);
    const alphaDeg = (alphaRad * 180) / Math.PI;
    const betaDeg = 90 - alphaDeg;

    // Side Labels
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`b = ${sideB}`, (x0 + x1) / 2 - 10, y0 + 20);
    ctx.fillText(`a = ${sideA}`, x1 + 10, (y0 + y2) / 2);
    ctx.fillStyle = '#16a34a';
    ctx.fillText(`c (hipotenusa) = ${hyp.toFixed(2)}`, (x0 + x2) / 2 - 30, (y0 + y2) / 2 - 10);

    // Angle Labels
    ctx.fillStyle = '#d97706';
    ctx.fillText(`\u03b1 = ${alphaDeg.toFixed(1)}°`, x0 + 25, y0 - 10);
    ctx.fillText(`\u03b2 = ${betaDeg.toFixed(1)}°`, x2 - 45, y2 + 25);
  }, [activeTab, type, sideA, sideB]);

  const radVal = (angleDeg * Math.PI) / 180;
  const sinVal = Math.sin(radVal).toFixed(3);
  const cosVal = Math.cos(radVal).toFixed(3);
  const tanVal = Math.abs(Math.cos(radVal)) < 0.001 ? 'Indefinido' : Math.tan(radVal).toFixed(3);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden my-4">
      {/* Header bar */}
      <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-base tracking-wide">
            {title || (type === 'unit_circle' ? 'Círculo Trigonométrico Interactivo' : type === 'function_grapher' ? 'Graficador de Funciones' : 'Calculadora de Triángulo Rectángulo')}
          </h3>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setActiveTab('canvas')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'canvas' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Visualizador 2D
          </button>
          <button
            onClick={() => setActiveTab('geogebra')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'geogebra' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            GeoGebra Web Applet
          </button>
        </div>
      </div>

      {/* Content Area */}
      {activeTab === 'canvas' ? (
        <div className="p-6 bg-slate-50">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
            {/* Canvas Render */}
            <div className="bg-white rounded-xl shadow-inner border border-slate-200 p-3 flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={440}
                height={340}
                className="w-full max-w-[440px] h-auto cursor-pointer rounded-lg"
              />
            </div>

            {/* Interactive Control Panel */}
            <div className="w-full md:w-80 bg-white p-5 rounded-xl border border-slate-200 space-y-4 text-sm">
              <div className="flex items-center gap-2 font-bold text-slate-800 border-b pb-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <span>Deslizadores y Parámetros</span>
              </div>

              {type === 'unit_circle' && (
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Ángulo \u03b8 (Grados):</span>
                      <span className="text-indigo-600 font-bold">{angleDeg}° ({(angleDeg / 180).toFixed(2)}\u03c0 rad)</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      step={1}
                      value={angleDeg}
                      onChange={e => setAngleDeg(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {/* Preset Buttons */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[30, 45, 60, 90, 120, 180, 270, 360].map(deg => (
                      <button
                        key={deg}
                        onClick={() => setAngleDeg(deg)}
                        className={`px-2 py-1 text-xs font-medium rounded border ${
                          angleDeg === deg ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {deg}°
                      </button>
                    ))}
                  </div>

                  {/* Computed Metrics */}
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-red-600 font-semibold">cos(\u03b8):</span>
                      <span className="font-bold text-slate-800">{cosVal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-600 font-semibold">sin(\u03b8):</span>
                      <span className="font-bold text-slate-800">{sinVal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-amber-600 font-semibold">tan(\u03b8):</span>
                      <span className="font-bold text-slate-800">{tanVal}</span>
                    </div>
                  </div>
                </div>
              )}

              {type === 'function_grapher' && (
                <div className="space-y-3">
                  {/* Select function */}
                  <div className="flex gap-2">
                    {(['sin', 'cos', 'tan'] as const).map(f => (
                      <button
                        key={f}
                        onClick={() => setFuncType(f)}
                        className={`flex-1 py-1 text-xs font-bold uppercase rounded border ${
                          funcType === f ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {f}(x)
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="flex justify-between text-xs font-semibold mb-1">
                      <span>Amplitud A:</span>
                      <span className="text-purple-600 font-bold">{amplitude}</span>
                    </label>
                    <input
                      type="range"
                      min={0.5}
                      max={4}
                      step={0.5}
                      value={amplitude}
                      onChange={e => setAmplitude(Number(e.target.value))}
                      className="w-full accent-purple-600"
                    />
                  </div>

                  <div>
                    <label className="flex justify-between text-xs font-semibold mb-1">
                      <span>Frecuencia / Período B:</span>
                      <span className="text-purple-600 font-bold">{frequency}</span>
                    </label>
                    <input
                      type="range"
                      min={0.5}
                      max={4}
                      step={0.5}
                      value={frequency}
                      onChange={e => setFrequency(Number(e.target.value))}
                      className="w-full accent-purple-600"
                    />
                  </div>

                  <div>
                    <label className="flex justify-between text-xs font-semibold mb-1">
                      <span>Desplazamiento Vertical D:</span>
                      <span className="text-purple-600 font-bold">{verticalShift}</span>
                    </label>
                    <input
                      type="range"
                      min={-3}
                      max={3}
                      step={1}
                      value={verticalShift}
                      onChange={e => setVerticalShift(Number(e.target.value))}
                      className="w-full accent-purple-600"
                    />
                  </div>

                  <div className="p-2.5 bg-purple-50 text-purple-900 text-xs rounded-lg font-mono font-semibold text-center border border-purple-200">
                    y = {amplitude} · {funcType}({frequency}x) {verticalShift >= 0 ? `+ ${verticalShift}` : `- ${Math.abs(verticalShift)}`}
                  </div>
                </div>
              )}

              {type === 'triangle_solver' && (
                <div className="space-y-3">
                  <div>
                    <label className="flex justify-between text-xs font-semibold mb-1">
                      <span>Cateto a (Opuesto):</span>
                      <span className="text-blue-600 font-bold">{sideA}</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={15}
                      step={1}
                      value={sideA}
                      onChange={e => setSideA(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <div>
                    <label className="flex justify-between text-xs font-semibold mb-1">
                      <span>Cateto b (Adyacente):</span>
                      <span className="text-blue-600 font-bold">{sideB}</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={15}
                      step={1}
                      value={sideB}
                      onChange={e => setSideB(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 text-xs space-y-1">
                    <div className="font-bold text-blue-900 border-b border-blue-200 pb-1">Cálculos Pitagóricos:</div>
                    <div className="flex justify-between text-slate-700">
                      <span>Hipotenusa (c):</span>
                      <span className="font-bold text-emerald-700">{Math.sqrt(sideA*sideA + sideB*sideB).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-700">
                      <span>Área:</span>
                      <span className="font-bold">{(0.5 * sideA * sideB).toFixed(1)} u²</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-slate-900 flex justify-center items-center min-h-[380px]">
          <iframe
            title="GeoGebra Web Material"
            src={
              type === 'unit_circle'
                ? 'https://www.geogebra.org/material/iframe/id/R6XmUuM6/width/700/height/400/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/true/asb/false/sri/true/rc/false/ld/false/sdz/true/ctl/false'
                : 'https://www.geogebra.org/material/iframe/id/v89KAnqC/width/700/height/400/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/true/asb/false/sri/true/rc/false/ld/false/sdz/true/ctl/false'
            }
            width="100%"
            height="380"
            style={{ border: 0, borderRadius: '12px' }}
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
};
