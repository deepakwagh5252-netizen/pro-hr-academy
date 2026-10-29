import React, { useState } from 'react';
import { Calculator, Sparkles, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

interface CompaRatioCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CompaRatioCalculatorModal: React.FC<CompaRatioCalculatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [baseSalary, setBaseSalary] = useState<number>(152000);
  const [rangeMin, setRangeMin] = useState<number>(135000);
  const [rangeMid, setRangeMid] = useState<number>(165000);
  const [rangeMax, setRangeMax] = useState<number>(195000);
  const [meritIncreasePct, setMeritIncreasePct] = useState<number>(4.5);

  if (!isOpen) return null;

  const compaRatio = rangeMid > 0 ? baseSalary / rangeMid : 0;
  const rangeSpan = rangeMax - rangeMin;
  const rangePenetration =
    rangeSpan > 0 ? Math.max(0, Math.min(100, ((baseSalary - rangeMin) / rangeSpan) * 100)) : 0;

  const simulatedSalary = baseSalary * (1 + meritIncreasePct / 100);
  const simulatedCompa = rangeMid > 0 ? simulatedSalary / rangeMid : 0;
  const simulatedPenetration =
    rangeSpan > 0 ? Math.max(0, Math.min(100, ((simulatedSalary - rangeMin) / rangeSpan) * 100)) : 0;

  const getPositionCategory = (ratio: number) => {
    if (ratio < 0.88) {
      return {
        label: 'Below Market Band (< 0.88)',
        desc: 'Significant retention or flight risk if performance is solid. Priority candidate for market equity adjustment.',
        colorClass: 'text-rose-700 bg-rose-50 border-rose-200',
      };
    } else if (ratio < 0.95) {
      return {
        label: 'Developing / Entry in Grade (0.88 – 0.94)',
        desc: 'Appropriate for recent promotions or new hires ramping into full role competencies.',
        colorClass: 'text-amber-700 bg-amber-50 border-amber-200',
      };
    } else if (ratio <= 1.05) {
      return {
        label: 'Competitive Market Parity (0.95 – 1.05)',
        desc: 'Healthy equilibrium. Employee is compensated right around target market median.',
        colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      };
    } else if (ratio <= 1.15) {
      return {
        label: 'Upper Tier / Advanced Mastery (1.06 – 1.15)',
        desc: 'Appropriate for sustained high performers or deep subject matter specialists.',
        colorClass: 'text-blue-700 bg-blue-50 border-blue-200',
      };
    } else {
      return {
        label: 'Top of Band Warning (> 1.15)',
        desc: 'Approaching salary range ceiling. Recommend focusing on variable incentives, LTI, or readiness for next grade promotion.',
        colorClass: 'text-purple-700 bg-purple-50 border-purple-200',
      };
    }
  };

  const currentCategory = getPositionCategory(compaRatio);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-lg border border-slate-200 max-w-xl w-full p-5 sm:p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 text-blue-700 rounded-md">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Compa-Ratio & Range Position Simulator
              </h2>
              <p className="text-xs text-slate-500">
                Evaluate salary positioning against market midpoint and simulate merit adjustments.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-semibold p-1"
          >
            ✕
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Current Base Salary
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-mono">$</span>
              <input
                type="number"
                step="1000"
                value={baseSalary}
                onChange={(e) => setBaseSalary(Number(e.target.value))}
                className="w-full pl-6 pr-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded focus:outline-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Band Minimum
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-mono">$</span>
              <input
                type="number"
                step="1000"
                value={rangeMin}
                onChange={(e) => setRangeMin(Number(e.target.value))}
                className="w-full pl-6 pr-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded focus:outline-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Band Midpoint (P50)
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-mono">$</span>
              <input
                type="number"
                step="1000"
                value={rangeMid}
                onChange={(e) => setRangeMid(Number(e.target.value))}
                className="w-full pl-6 pr-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded focus:outline-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Band Maximum
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-mono">$</span>
              <input
                type="number"
                step="1000"
                value={rangeMax}
                onChange={(e) => setRangeMax(Number(e.target.value))}
                className="w-full pl-6 pr-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded focus:outline-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Calculated Results */}
        <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div>
            <span className="text-xs text-slate-500 block mb-0.5">Calculated Compa-Ratio</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {compaRatio.toFixed(2)}
              </span>
              <span className="text-xs text-slate-500">
                ({(compaRatio * 100).toFixed(0)}% of mid)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Formula: Base ÷ Midpoint</p>
          </div>

          <div>
            <span className="text-xs text-slate-500 block mb-0.5">Range Penetration</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {rangePenetration.toFixed(1)}%
              </span>
              <span className="text-xs text-slate-500">across salary band</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Formula: (Base - Min) ÷ (Max - Min)</p>
          </div>

          {/* Visual Band Gauge */}
          <div className="col-span-2 pt-2">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Min: ${rangeMin.toLocaleString()}</span>
              <span>Mid: ${rangeMid.toLocaleString()}</span>
              <span>Max: ${rangeMax.toLocaleString()}</span>
            </div>
            <div className="relative w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="absolute top-0 bottom-0 left-0 bg-blue-600 rounded-full transition-all"
                style={{ width: `${rangePenetration}%` }}
              />
              <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-700/60" title="Midpoint" />
            </div>
          </div>
        </div>

        {/* Guidance Box */}
        <div className={`p-3 rounded-lg border text-xs ${currentCategory.colorClass}`}>
          <div className="font-semibold mb-0.5">{currentCategory.label}</div>
          <p className="text-slate-600 leading-relaxed">{currentCategory.desc}</p>
        </div>

        {/* Merit Increase Simulator */}
        <div className="border-t border-slate-200 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
              <span>Simulate Merit / Market Adjustment</span>
            </span>
            <div className="flex items-center gap-1">
              {[2, 3.5, 5, 8].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setMeritIncreasePct(pct)}
                  className={`px-2 py-0.5 text-[11px] font-mono rounded ${
                    meritIncreasePct === pct
                      ? 'bg-blue-600 text-white font-medium'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  +{pct}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs p-3 bg-blue-50/50 rounded-lg border border-blue-100">
            <div className="space-y-0.5">
              <span className="text-slate-500">Proposed Adjustment:</span>
              <div className="font-mono font-semibold text-slate-900">
                +{meritIncreasePct}% (${(simulatedSalary - baseSalary).toLocaleString()})
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-slate-500">New Base Salary:</span>
              <div className="font-mono font-semibold text-slate-900">
                ${simulatedSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-slate-500">New Compa-Ratio:</span>
              <div className="font-mono font-semibold text-blue-700">
                {simulatedCompa.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded border border-slate-300"
          >
            Close Simulator
          </button>
        </div>
      </div>
    </div>
  );
};
