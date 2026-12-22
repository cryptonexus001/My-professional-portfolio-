import React, { useMemo, useState } from 'react';
import {
  ILLUSTRATIVE_FARM_DATASET,
  CORRELATION_VARIABLES,
  computePearsonCorrelation,
} from '../data/portfolioData';
import { RotateCcw, Download, Info } from 'lucide-react';

export const EconometricLab: React.FC = () => {
  const [fertilizer, setFertilizer] = useState<number>(120);
  const [labor, setLabor] = useState<number>(320);
  const [capital, setCapital] = useState<number>(1400);
  const [rainfall, setRainfall] = useState<number>(820);
  const [marketPrice, setMarketPrice] = useState<number>(340);
  const [activeTab, setActiveTab] = useState<'curve' | 'correlation' | 'dataset'>('curve');

  // Assumed illustrative Cobb-Douglas parameters for pedagogical demonstration
  const A = 0.18;
  const bFertilizer = 0.38;
  const bLabor = 0.28;
  const bCapital = 0.22;
  const bRainfall = 0.12;

  const simulation = useMemo(() => {
    const yieldTons =
      A *
      Math.pow(fertilizer, bFertilizer) *
      Math.pow(labor, bLabor) *
      Math.pow(capital / 100, bCapital) *
      Math.pow(rainfall / 800, bRainfall);

    const mppFertilizerKg = ((bFertilizer * yieldTons) / fertilizer) * 1000;
    const grossRevenue = yieldTons * marketPrice;
    const totalCost = fertilizer * 0.85 + labor * 2.5 + capital * 0.15;
    const netMargin = grossRevenue - totalCost;
    const bcRatio = grossRevenue / (totalCost || 1);

    return {
      yieldTons,
      mppFertilizerKg,
      grossRevenue,
      totalCost,
      netMargin,
      bcRatio,
      returnsToScale: bFertilizer + bLabor + bCapital,
    };
  }, [fertilizer, labor, capital, rainfall, marketPrice]);

  const curvePoints = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let f = 20; f <= 260; f += 15) {
      const yVal =
        A *
        Math.pow(f, bFertilizer) *
        Math.pow(labor, bLabor) *
        Math.pow(capital / 100, bCapital) *
        Math.pow(rainfall / 800, bRainfall);
      pts.push({ x: f, y: yVal });
    }
    return pts;
  }, [labor, capital, rainfall]);

  const maxCurveY = useMemo(() => {
    const rawMax = Math.max(...curvePoints.map((p) => p.y), simulation.yieldTons, 7);
    return Math.ceil(rawMax);
  }, [curvePoints, simulation.yieldTons]);

  // Exact Pearson correlation matrix computed directly from ILLUSTRATIVE_FARM_DATASET
  const correlationMatrix = useMemo(() => {
    return CORRELATION_VARIABLES.map((rowVar) => {
      const rowValues = ILLUSTRATIVE_FARM_DATASET.map((d) => d[rowVar.key]);
      return {
        label: rowVar.label,
        values: CORRELATION_VARIABLES.map((colVar) => {
          const colValues = ILLUSTRATIVE_FARM_DATASET.map((d) => d[colVar.key]);
          return computePearsonCorrelation(rowValues, colValues);
        }),
      };
    });
  }, []);

  const handleReset = () => {
    setFertilizer(120);
    setLabor(320);
    setCapital(1400);
    setRainfall(820);
    setMarketPrice(340);
  };

  const handleDownloadCsv = () => {
    const header = 'farm_id,fertilizer_kg,labor_hours,capital_usd,rainfall_mm,yield_tons';
    const rows = ILLUSTRATIVE_FARM_DATASET.map(
      (r) => `${r.farmId},${r.fertilizerKg},${r.laborHours},${r.capitalUsd},${r.rainfallMm},${r.yieldTons}`
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'illustrative_farm_demo.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const xScale = (f: number) => 52 + ((f - 20) / 240) * 432;
  const yScale = (y: number) => 175 - (y / maxCurveY) * 148;
  const linePath = curvePoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(p.x).toFixed(1)} ${yScale(p.y).toFixed(1)}`)
    .join(' ');
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => maxCurveY * t);
  const currentX = xScale(fertilizer);
  const currentY = yScale(simulation.yieldTons);

  return (
    <section id="lab" className="py-20 sm:py-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-10 space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Interactive Demonstration
          </p>
          <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
            Illustrative Cobb-Douglas Production Model
          </h2>
          <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
            Adjust input levels below to inspect diminishing marginal returns and sensitivity on farm margins under assumed elasticities.
          </p>
        </div>

        {/* Upfront Transparency Banner */}
        <div className="mb-10 p-4 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-subtle)] flex items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          <Info className="h-4 w-4 text-[var(--accent-ink)] shrink-0 mt-0.5" />
          <p>
            <strong className="font-semibold text-[var(--text-primary)]">Methodological transparency:</strong>{' '}
            This interactive simulator uses illustrative baseline parameters (A = 0.18, β₁ = 0.38, β₂ = 0.28, β₃ = 0.22, β₄ = 0.12) and a synthetic 10-row demonstration table for educational exploration. It is not raw University of Ilorin survey output. Correlation coefficients are computed live in-browser from the displayed demo rows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-4 border border-[var(--border-hairline)] bg-[var(--surface-elevated)] rounded-md p-6 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-hairline)]">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                Model Inputs
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--accent-ink)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            {[
              {
                id: 'slider-fertilizer',
                label: 'Fertilizer',
                value: `${fertilizer} kg/ha`,
                hint: 'Assumed β₁ = 0.38',
                min: 30,
                max: 250,
                step: 5,
                num: fertilizer,
                onChange: setFertilizer,
              },
              {
                id: 'slider-labor',
                label: 'Labor',
                value: `${labor} hrs/ha`,
                hint: 'Assumed β₂ = 0.28',
                min: 150,
                max: 500,
                step: 10,
                num: labor,
                onChange: setLabor,
              },
              {
                id: 'slider-capital',
                label: 'Capital',
                value: `$${capital.toLocaleString()}`,
                hint: 'Assumed β₃ = 0.22',
                min: 500,
                max: 2500,
                step: 50,
                num: capital,
                onChange: setCapital,
              },
              {
                id: 'slider-rainfall',
                label: 'Annual Rainfall',
                value: `${rainfall} mm`,
                hint: 'Assumed β₄ = 0.12',
                min: 600,
                max: 1100,
                step: 20,
                num: rainfall,
                onChange: setRainfall,
              },
              {
                id: 'slider-price',
                label: 'Output Price',
                value: `$${marketPrice} / t`,
                hint: 'Gross revenue basis',
                min: 250,
                max: 450,
                step: 5,
                num: marketPrice,
                onChange: setMarketPrice,
              },
            ].map((ctrl) => (
              <div key={ctrl.id} className="space-y-2">
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor={ctrl.id} className="font-medium text-[var(--text-primary)]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono font-medium text-[var(--accent-ink)] tabular-nums">
                    {ctrl.value}
                  </span>
                </div>
                <input
                  id={ctrl.id}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={ctrl.num}
                  onChange={(e) => ctrl.onChange(Number(e.target.value))}
                  className="dossier-slider"
                />
                <p className="text-[11px] text-[var(--text-muted)]">{ctrl.hint}</p>
              </div>
            ))}

            <div className="pt-4 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)] leading-relaxed">
              Sum of input elasticities (β₁ + β₂ + β₃ ={' '}
              <span className="font-mono tabular-nums text-[var(--text-primary)]">
                {simulation.returnsToScale.toFixed(2)}
              </span>
              ) exhibits decreasing returns to scale.
            </div>
          </div>

          {/* Outputs & Visuals Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Compact Numeric Summary Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--border-hairline)] rounded-md bg-[var(--surface-elevated)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
              <div className="p-4">
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Simulated Yield
                </dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  {simulation.yieldTons.toFixed(2)}{' '}
                  <span className="text-xs font-normal text-[var(--text-muted)]">t/ha</span>
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Gross Revenue
                </dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  ${Math.round(simulation.grossRevenue).toLocaleString()}
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Est. Margin
                </dt>
                <dd
                  className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                    simulation.netMargin >= 0
                      ? 'text-[var(--accent-ink)]'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {simulation.netMargin < 0 ? '-' : ''}$
                  {Math.abs(Math.round(simulation.netMargin)).toLocaleString()}
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Benefit / Cost
                </dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  {simulation.bcRatio.toFixed(2)}×
                </dd>
              </div>
            </dl>

            {/* Visualization Panel */}
            <div className="border border-[var(--border-hairline)] rounded-md bg-[var(--surface-elevated)] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-4 border-b border-[var(--border-hairline)]">
                <div className="flex gap-6">
                  {[
                    { id: 'curve', label: 'Response Curve' },
                    { id: 'correlation', label: 'Correlation Matrix' },
                    { id: 'dataset', label: 'Demo Dataset (n=10)' },
                  ].map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`relative pb-3 text-xs sm:text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'font-medium text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {tab.label}
                        {isActive && (
                          <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--accent-primary)]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {activeTab === 'dataset' && (
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-ink)] hover:underline cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                )}
              </div>

              <div className="p-6">
                {activeTab === 'curve' && (
                  <div className="space-y-3">
                    <figure>
                      <svg
                        viewBox="0 0 510 215"
                        className="w-full h-auto"
                        role="img"
                        aria-label="Fertilizer yield response curve under selected inputs"
                      >
                        {/* Horizontal grid lines */}
                        {yTicks.map((tick, i) => {
                          const py = yScale(tick);
                          return (
                            <g key={i}>
                              <line
                                x1="52"
                                y1={py}
                                x2="484"
                                y2={py}
                                stroke="var(--border-hairline)"
                                strokeDasharray={i === 0 ? undefined : '3 3'}
                              />
                              <text
                                x="44"
                                y={py + 3}
                                textAnchor="end"
                                fontSize="10"
                                fill="var(--text-muted)"
                                fontFamily="var(--font-mono)"
                              >
                                {tick.toFixed(1)}t
                              </text>
                            </g>
                          );
                        })}

                        {/* X-axis tick labels */}
                        {[40, 80, 120, 160, 200, 240].map((val) => (
                          <text
                            key={val}
                            x={xScale(val)}
                            y="194"
                            textAnchor="middle"
                            fontSize="10"
                            fill="var(--text-muted)"
                            fontFamily="var(--font-mono)"
                          >
                            {val}
                          </text>
                        ))}

                        {/* Curve line */}
                        <path
                          d={linePath}
                          fill="none"
                          stroke="var(--accent-primary)"
                          strokeWidth="2.2"
                          strokeLinejoin="round"
                        />

                        {/* Active point guide */}
                        <line
                          x1={currentX}
                          y1={currentY}
                          x2={currentX}
                          y2="175"
                          stroke="var(--accent-primary)"
                          strokeDasharray="3 3"
                          opacity="0.55"
                        />
                        <circle
                          cx={currentX}
                          cy={currentY}
                          r="5"
                          fill="var(--accent-primary)"
                          stroke="var(--surface-elevated)"
                          strokeWidth="2"
                        />
                        {(() => {
                          const labelText = `${simulation.yieldTons.toFixed(2)} t @ ${fertilizer} kg`;
                          const placeBelowRight = currentX < 360;
                          const tx = placeBelowRight ? currentX + 10 : currentX - 10;
                          const ty = Math.min(currentY + 20, 166);
                          return (
                            <text
                              x={tx}
                              y={ty}
                              textAnchor={placeBelowRight ? 'start' : 'end'}
                              fontSize="10"
                              fontWeight="600"
                              fill="var(--accent-ink)"
                              fontFamily="var(--font-mono)"
                              stroke="var(--surface-elevated)"
                              strokeWidth="4"
                              paintOrder="stroke"
                              strokeLinejoin="round"
                            >
                              {labelText}
                            </text>
                          );
                        })()}

                        <text
                          x="268"
                          y="211"
                          textAnchor="middle"
                          fontSize="10"
                          fill="var(--text-muted)"
                          fontFamily="var(--font-sans)"
                        >
                          Fertilizer application (kg/ha), holding other inputs constant
                        </text>
                      </svg>
                    </figure>
                    <div className="flex flex-wrap justify-between gap-2 pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                      <span>
                        Marginal physical product of fertilizer:{' '}
                        <strong className="font-mono text-[var(--text-primary)] tabular-nums">
                          +{simulation.mppFertilizerKg.toFixed(1)} kg
                        </strong>{' '}
                        output per additional kg input
                      </span>
                      <span>
                        Variable cost model:{' '}
                        <strong className="font-mono text-[var(--text-primary)] tabular-nums">
                          ${Math.round(simulation.totalCost).toLocaleString()}
                        </strong>
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'correlation' && (
                  <div className="space-y-3">
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                            <th className="py-2 pr-3 text-left font-medium">Variable</th>
                            {CORRELATION_VARIABLES.map((col) => (
                              <th key={col.key} className="py-2 px-2 text-right font-medium">
                                {col.label}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-hairline)] font-mono tabular-nums">
                          {correlationMatrix.map((row) => (
                            <tr key={row.label}>
                              <td className="py-2.5 pr-3 font-sans font-medium text-[var(--text-primary)]">
                                {row.label}
                              </td>
                              {row.values.map((r, cIdx) => {
                                const isDiag = row.label === CORRELATION_VARIABLES[cIdx].label;
                                return (
                                  <td
                                    key={cIdx}
                                    className={`py-2.5 px-2 text-right ${
                                      isDiag
                                        ? 'text-[var(--text-muted)]'
                                        : r >= 0.9
                                        ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)] font-semibold'
                                        : 'text-[var(--text-secondary)]'
                                    }`}
                                  >
                                    {r.toFixed(2)}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Pearson r computed directly from the 10-row illustrative demonstration dataset. High collinearity between demo inputs is expected in synthetic proportional data.
                    </p>
                  </div>
                )}

                {activeTab === 'dataset' && (
                  <div className="space-y-3">
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                            <th className="py-2 pr-3 text-left font-medium">Record</th>
                            <th className="py-2 px-2 text-right font-medium">Fertilizer (kg)</th>
                            <th className="py-2 px-2 text-right font-medium">Labor (hrs)</th>
                            <th className="py-2 px-2 text-right font-medium">Capital ($)</th>
                            <th className="py-2 px-2 text-right font-medium">Rainfall (mm)</th>
                            <th className="py-2 pl-2 text-right font-medium">Yield (t)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-hairline)] font-mono tabular-nums text-[var(--text-secondary)]">
                          {ILLUSTRATIVE_FARM_DATASET.map((row) => (
                            <tr key={row.farmId}>
                              <td className="py-2 pr-3 font-medium text-[var(--accent-ink)]">
                                {row.farmId}
                              </td>
                              <td className="py-2 px-2 text-right">{row.fertilizerKg}</td>
                              <td className="py-2 px-2 text-right">{row.laborHours}</td>
                              <td className="py-2 px-2 text-right">${row.capitalUsd.toLocaleString()}</td>
                              <td className="py-2 px-2 text-right">{row.rainfallMm}</td>
                              <td className="py-2 pl-2 text-right font-semibold text-[var(--text-primary)]">
                                {row.yieldTons.toFixed(1)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Synthetic demonstration records provided for transparency; downloadable as CSV to reproduce the correlation matrix above.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
