import React, { useState, useMemo } from 'react';
import { SAMPLE_ECONOMETRIC_DATA, CORRELATION_MATRIX } from '../data/portfolioData';
import { 
  Activity, 
  Sliders, 
  RefreshCw, 
  Info, 
  Layers, 
  DollarSign, 
  Wheat
} from 'lucide-react';

export const EconometricLab: React.FC = () => {
  // Input parameters state for the Cobb-Douglas econometric simulation
  const [fertilizer, setFertilizer] = useState<number>(120); // kg
  const [labor, setLabor] = useState<number>(320); // hours
  const [capital, setCapital] = useState<number>(1400); // USD
  const [rainfall, setRainfall] = useState<number>(820); // mm
  const [marketPrice, setMarketPrice] = useState<number>(340); // $/ton
  const [activeTab, setActiveTab] = useState<'curve' | 'correlation' | 'dataset'>('curve');

  // Econometric calculations based on Cobb-Douglas: Y = A * L^β1 * K^β2 * F^β3 * R^β4
  const simulationResults = useMemo(() => {
    const A = 0.18; // Total Factor Productivity baseline
    const bFertilizer = 0.38;
    const bLabor = 0.28;
    const bCapital = 0.22;
    const bRainfall = 0.12;

    // Predicted Yield (Tons)
    const yieldTons = A * 
      Math.pow(fertilizer, bFertilizer) * 
      Math.pow(labor, bLabor) * 
      Math.pow(capital / 100, bCapital) * 
      Math.pow(rainfall / 800, bRainfall);

    // Marginal Product of Fertilizer (MPPf = dY/dF = β * Y / F)
    const mppFertilizer = (bFertilizer * yieldTons) / fertilizer; // tons per kg
    
    // Revenue & Costs
    const grossRevenue = yieldTons * marketPrice;
    const fertilizerCost = fertilizer * 0.85; // $0.85 per kg
    const laborCost = labor * 2.50; // $2.50 per hour
    const fixedCapitalCost = capital * 0.15; // depreciation/operational share
    const totalVariableCost = fertilizerCost + laborCost + fixedCapitalCost;
    const netReturn = grossRevenue - totalVariableCost;
    const costBenefitRatio = grossRevenue / (totalVariableCost || 1);

    // Returns to scale check
    const returnToScale = bFertilizer + bLabor + bCapital; // 0.88 -> Diminishing returns

    return {
      yieldTons: Number(yieldTons.toFixed(2)),
      mppFertilizer: Number((mppFertilizer * 1000).toFixed(1)), // kg grain per kg fertilizer
      grossRevenue: Math.round(grossRevenue),
      totalCost: Math.round(totalVariableCost),
      netReturn: Math.round(netReturn),
      costBenefitRatio: Number(costBenefitRatio.toFixed(2)),
      returnToScale: Number(returnToScale.toFixed(2)),
    };
  }, [fertilizer, labor, capital, rainfall, marketPrice]);

  // Generate curve points for fertilizer response curve (holding other inputs constant)
  const curvePoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const A = 0.18;
    const bFertilizer = 0.38;
    const bLabor = 0.28;
    const bCapital = 0.22;
    const bRainfall = 0.12;

    for (let f = 20; f <= 260; f += 20) {
      const yVal = A * 
        Math.pow(f, bFertilizer) * 
        Math.pow(labor, bLabor) * 
        Math.pow(capital / 100, bCapital) * 
        Math.pow(rainfall / 800, bRainfall);
      points.push({ x: f, y: Number(yVal.toFixed(2)) });
    }
    return points;
  }, [labor, capital, rainfall]);

  const handleReset = () => {
    setFertilizer(120);
    setLabor(320);
    setCapital(1400);
    setRainfall(820);
    setMarketPrice(340);
  };

  return (
    <section id="lab" className="py-24 bg-white dark:bg-stone-950 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>INTERACTIVE ECONOMETRICS LAB</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Agricultural Production Modeling Simulator
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            Explore how empirical econometric parameters (Cobb-Douglas production functions, input elasticities, and factor productivity) predict crop yields and farm profitability.
          </p>
        </div>

        {/* Main Lab Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Input Sliders Controls (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-stone-50 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 shadow-sm backdrop-blur-md space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2 text-stone-900 dark:text-stone-100 font-bold text-base">
                  <Sliders className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Factor Input Controls</span>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-[11px] font-mono text-stone-500 hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              {/* Slider 1: Fertilizer */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-700 dark:text-stone-300 font-medium flex items-center gap-1.5">
                    <Wheat className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    Fertilizer Input
                  </span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-white dark:bg-stone-950 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 shadow-xs">
                    {fertilizer} kg/ha
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="250"
                  step="5"
                  value={fertilizer}
                  onChange={(e) => setFertilizer(Number(e.target.value))}
                  className="w-full accent-emerald-600 dark:accent-emerald-500 bg-stone-200 dark:bg-stone-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                  <span>30 kg (Low)</span>
                  <span>Elasticity: β₁ = 0.38</span>
                  <span>250 kg (High)</span>
                </div>
              </div>

              {/* Slider 2: Labor */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-700 dark:text-stone-300 font-medium flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    Labor Allocation
                  </span>
                  <span className="font-mono font-bold text-teal-700 dark:text-teal-400 bg-white dark:bg-stone-950 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 shadow-xs">
                    {labor} hrs/ha
                  </span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="500"
                  step="10"
                  value={labor}
                  onChange={(e) => setLabor(Number(e.target.value))}
                  className="w-full accent-teal-600 dark:accent-teal-500 bg-stone-200 dark:bg-stone-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                  <span>150 hrs</span>
                  <span>Elasticity: β₂ = 0.28</span>
                  <span>500 hrs</span>
                </div>
              </div>

              {/* Slider 3: Capital */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-700 dark:text-stone-300 font-medium flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    Capital Investment
                  </span>
                  <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400 bg-white dark:bg-stone-950 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 shadow-xs">
                    ${capital} USD
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="2500"
                  step="50"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full accent-cyan-600 dark:accent-cyan-500 bg-stone-200 dark:bg-stone-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                  <span>$500</span>
                  <span>Elasticity: β₃ = 0.22</span>
                  <span>$2,500</span>
                </div>
              </div>

              {/* Slider 4: Rainfall Exogenous Variable */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-700 dark:text-stone-300 font-medium flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    Annual Rainfall
                  </span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400 bg-white dark:bg-stone-950 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 shadow-xs">
                    {rainfall} mm
                  </span>
                </div>
                <input
                  type="range"
                  min="600"
                  max="1100"
                  step="20"
                  value={rainfall}
                  onChange={(e) => setRainfall(Number(e.target.value))}
                  className="w-full accent-blue-600 dark:accent-blue-500 bg-stone-200 dark:bg-stone-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                  <span>600 mm (Drought)</span>
                  <span>Normal: 820 mm</span>
                  <span>1100 mm (Optimal)</span>
                </div>
              </div>

              {/* Slider 5: Market Price */}
              <div className="space-y-2 pt-2 border-t border-stone-200 dark:border-stone-800/80">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-700 dark:text-stone-300 font-medium">Market Price per Ton</span>
                  <span className="font-mono font-bold text-amber-700 dark:text-amber-400 bg-white dark:bg-stone-950 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 shadow-xs">
                    ${marketPrice} / ton
                  </span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="450"
                  step="5"
                  value={marketPrice}
                  onChange={(e) => setMarketPrice(Number(e.target.value))}
                  className="w-full accent-amber-600 dark:accent-amber-500 bg-stone-200 dark:bg-stone-800 rounded-lg cursor-pointer h-2"
                />
              </div>

            </div>

            {/* Model Mathematical Specification Info Card */}
            <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-2">
              <div className="flex items-center gap-1.5 text-stone-900 dark:text-stone-300 font-mono font-semibold text-[11px]">
                <Info className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Econometric Specification</span>
              </div>
              <p>
                Sum of elasticities (Σβ = {simulationResults.returnToScale}) indicates <strong className="text-stone-900 dark:text-stone-200">decreasing returns to scale</strong>. Incremental inputs yield positive but diminishing marginal product.
              </p>
            </div>

          </div>

          {/* Right Column: Predictive Results & Visual Output (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Results Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-stone-900/80 border border-emerald-300 dark:border-emerald-500/30 text-center shadow-sm">
                <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400 uppercase">Predicted Yield</div>
                <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                  {simulationResults.yieldTons} <span className="text-xs font-normal text-stone-500 dark:text-stone-400">t/ha</span>
                </div>
                <div className="text-[10px] text-emerald-700 dark:text-emerald-300/80 mt-0.5">Estimated Output</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 text-center shadow-sm">
                <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400 uppercase">Gross Revenue</div>
                <div className="text-2xl font-bold font-mono text-stone-900 dark:text-stone-100 mt-1">
                  ${simulationResults.grossRevenue}
                </div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">At ${marketPrice}/ton</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 text-center shadow-sm">
                <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400 uppercase">Net Farm Margin</div>
                <div className={`text-2xl font-bold font-mono mt-1 ${
                  simulationResults.netReturn >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
                }`}>
                  ${simulationResults.netReturn}
                </div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">After Variable Costs</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 text-center shadow-sm">
                <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400 uppercase">Benefit/Cost (B/C)</div>
                <div className="text-2xl font-bold font-mono text-teal-600 dark:text-teal-400 mt-1">
                  {simulationResults.costBenefitRatio}x
                </div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">Efficiency Ratio</div>
              </div>
            </div>

            {/* Visualizer Tabs: Yield Response Curve / Correlation Matrix / Dataset View */}
            <div className="p-6 rounded-3xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 shadow-sm backdrop-blur-md">
              
              {/* Tab Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setActiveTab('curve')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === 'curve'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-stone-100 dark:bg-stone-950 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                    }`}
                  >
                    Yield Response Curve
                  </button>
                  <button
                    onClick={() => setActiveTab('correlation')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === 'correlation'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-stone-100 dark:bg-stone-950 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                    }`}
                  >
                    Correlation Matrix
                  </button>
                  <button
                    onClick={() => setActiveTab('dataset')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === 'dataset'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-stone-100 dark:bg-stone-950 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                    }`}
                  >
                    Sample Empirical Data
                  </button>
                </div>
                <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400 hidden sm:inline">
                  Matplotlib/Seaborn Equivalent
                </span>
              </div>

              {/* Tab 1: Yield Response Curve Visualization */}
              {activeTab === 'curve' && (
                <div className="space-y-4">
                  <div className="h-64 w-full relative bg-stone-950 rounded-2xl p-4 border border-stone-800 flex flex-col justify-between overflow-hidden shadow-inner">
                    
                    {/* SVG Curve Plot */}
                    <svg className="w-full h-48 overflow-visible" viewBox="0 0 500 180">
                      {/* Grid Lines */}
                      <line x1="40" y1="20" x2="480" y2="20" stroke="#292524" strokeDasharray="3 3" />
                      <line x1="40" y1="60" x2="480" y2="60" stroke="#292524" strokeDasharray="3 3" />
                      <line x1="40" y1="100" x2="480" y2="100" stroke="#292524" strokeDasharray="3 3" />
                      <line x1="40" y1="140" x2="480" y2="140" stroke="#292524" strokeDasharray="3 3" />
                      
                      {/* Axis Labels */}
                      <text x="15" y="25" fill="#78716c" fontSize="10" fontFamily="monospace">7t</text>
                      <text x="15" y="65" fill="#78716c" fontSize="10" fontFamily="monospace">5t</text>
                      <text x="15" y="105" fill="#78716c" fontSize="10" fontFamily="monospace">3t</text>
                      <text x="15" y="145" fill="#78716c" fontSize="10" fontFamily="monospace">1t</text>

                      {/* Yield Response Line Path */}
                      <path
                        d={curvePoints.reduce((acc, pt, i) => {
                          const svgX = 40 + ((pt.x - 20) / 240) * 440;
                          const svgY = 160 - (pt.y / 7.5) * 140;
                          return `${acc} ${i === 0 ? 'M' : 'L'} ${svgX} ${svgY}`;
                        }, '')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="3"
                      />

                      {/* Shaded area under curve */}
                      <path
                        d={`${curvePoints.reduce((acc, pt, i) => {
                          const svgX = 40 + ((pt.x - 20) / 240) * 440;
                          const svgY = 160 - (pt.y / 7.5) * 140;
                          return `${acc} ${i === 0 ? 'M' : 'L'} ${svgX} ${svgY}`;
                        }, '')} L 480 160 L 40 160 Z`}
                        fill="url(#emeraldGradient)"
                        opacity="0.15"
                      />

                      {/* Current Slider Position Indicator */}
                      {(() => {
                        const currentX = 40 + ((fertilizer - 20) / 240) * 440;
                        const currentY = 160 - (simulationResults.yieldTons / 7.5) * 140;
                        return (
                          <g>
                            <line x1={currentX} y1="20" x2={currentX} y2="160" stroke="#10b981" strokeDasharray="2 2" opacity="0.6" />
                            <circle cx={currentX} cy={currentY} r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                            <text x={Math.min(currentX + 8, 410)} y={currentY - 8} fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
                              {simulationResults.yieldTons}t @ {fertilizer}kg
                            </text>
                          </g>
                        );
                      })()}

                      <defs>
                        <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Bottom Legend */}
                    <div className="flex justify-between items-center text-[10px] font-mono text-stone-400 px-4 pt-1 border-t border-stone-800">
                      <span>X-Axis: Fertilizer Application (20kg → 260kg/ha)</span>
                      <span className="text-emerald-400">Y-Axis: Total Yield (Tons)</span>
                    </div>
                  </div>

                  <div className="text-xs text-stone-600 dark:text-stone-400 flex items-center justify-between">
                    <span>Marginal Physical Product (MPP): <strong className="text-stone-900 dark:text-stone-200">+{simulationResults.mppFertilizer} kg</strong> crop per additional kg fertilizer.</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-mono font-semibold">R² = 0.89</span>
                  </div>
                </div>
              )}

              {/* Tab 2: Correlation Matrix Heatmap */}
              {activeTab === 'correlation' && (
                <div className="space-y-3">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-500 dark:text-stone-400 font-mono">
                          <th className="pb-2 font-medium">Variable</th>
                          <th className="pb-2 text-center">Fertilizer</th>
                          <th className="pb-2 text-center">Labor</th>
                          <th className="pb-2 text-center">Capital</th>
                          <th className="pb-2 text-center">Rainfall</th>
                          <th className="pb-2 text-center">Yield</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200 dark:divide-stone-800/60 font-mono">
                        {CORRELATION_MATRIX.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-stone-50 dark:hover:bg-stone-900/40">
                            <td className="py-2.5 font-medium text-stone-800 dark:text-stone-200">{row.variable}</td>
                            <td className={`py-2.5 text-center font-bold ${row.fertilizer >= 0.8 ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' : 'text-stone-700 dark:text-stone-300'}`}>
                              {row.fertilizer.toFixed(2)}
                            </td>
                            <td className={`py-2.5 text-center font-bold ${row.labor >= 0.8 ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' : 'text-stone-700 dark:text-stone-300'}`}>
                              {row.labor.toFixed(2)}
                            </td>
                            <td className={`py-2.5 text-center font-bold ${row.capital >= 0.8 ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' : 'text-stone-700 dark:text-stone-300'}`}>
                              {row.capital.toFixed(2)}
                            </td>
                            <td className={`py-2.5 text-center font-bold ${row.rainfall >= 0.8 ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' : 'text-stone-700 dark:text-stone-300'}`}>
                              {row.rainfall.toFixed(2)}
                            </td>
                            <td className={`py-2.5 text-center font-bold ${row.yield >= 0.9 ? 'text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/40' : 'text-stone-700 dark:text-stone-300'}`}>
                              {row.yield.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 font-mono pt-1">
                    *Pearson correlation coefficients calculated in Python (Pandas .corr() method).
                  </p>
                </div>
              )}

              {/* Tab 3: Dataset Sample Records */}
              {activeTab === 'dataset' && (
                <div className="space-y-3">
                  <div className="overflow-x-auto max-h-64 overflow-y-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="sticky top-0 bg-stone-100 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400">
                        <tr>
                          <th className="py-2 px-2">Farm ID</th>
                          <th className="py-2 px-2">Fertilizer (kg)</th>
                          <th className="py-2 px-2">Labor (hrs)</th>
                          <th className="py-2 px-2">Capital ($)</th>
                          <th className="py-2 px-2">Rainfall (mm)</th>
                          <th className="py-2 px-2">Observed Yield</th>
                          <th className="py-2 px-2">Predicted Yield</th>
                          <th className="py-2 px-2">Efficiency</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200 dark:divide-stone-800/60 text-stone-700 dark:text-stone-300">
                        {SAMPLE_ECONOMETRIC_DATA.map((row, idx) => (
                          <tr key={idx} className="hover:bg-stone-50 dark:hover:bg-stone-900/60">
                            <td className="py-2 px-2 text-emerald-700 dark:text-emerald-400 font-bold">{row.farmId}</td>
                            <td className="py-2 px-2">{row.fertilizerKg}</td>
                            <td className="py-2 px-2">{row.laborHours}</td>
                            <td className="py-2 px-2">${row.capitalUsd}</td>
                            <td className="py-2 px-2">{row.rainfallMm}</td>
                            <td className="py-2 px-2 font-bold text-stone-900 dark:text-stone-100">{row.yieldTons} t</td>
                            <td className="py-2 px-2 text-teal-700 dark:text-teal-400">{row.predictedYield} t</td>
                            <td className="py-2 px-2 text-emerald-700 dark:text-emerald-300 font-semibold">{(row.efficiencyScore * 100).toFixed(0)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 font-mono">
                    Aggregated survey dataset processed in Python with missing value imputation.
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
