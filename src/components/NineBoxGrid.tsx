import React, { useState } from 'react';
import { TalentLeader } from '../types/hrbp';
import { UserPlus, UserCheck, AlertTriangle, ShieldCheck, Edit2, Trash2 } from 'lucide-react';

interface NineBoxGridProps {
  leaders: TalentLeader[];
  onUpdateLeader: (leader: TalentLeader) => void;
  onAddLeader: (leader: Omit<TalentLeader, 'id'>) => void;
  onDeleteLeader: (id: string) => void;
}

interface BoxMeta {
  box: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  potential: 'High' | 'Medium' | 'Low';
  performance: 'Low' | 'Medium' | 'High';
  name: string;
  subtext: string;
  bgClass: string;
  badgeClass: string;
}

const BOX_DEFINITIONS: Record<number, BoxMeta> = {
  3: {
    box: 3,
    potential: 'High',
    performance: 'Low',
    name: 'Box 3: High Pot / Low Perf',
    subtext: 'Emerging but misaligned · Rough diamond',
    bgClass: 'bg-amber-50/50 hover:bg-amber-50 border-amber-200/70',
    badgeClass: 'text-amber-800 bg-amber-100/70',
  },
  6: {
    box: 6,
    potential: 'High',
    performance: 'Medium',
    name: 'Box 6: High Pot / Solid Perf',
    subtext: 'Future leaders · High potential talent',
    bgClass: 'bg-blue-50/50 hover:bg-blue-50 border-blue-200/70',
    badgeClass: 'text-blue-800 bg-blue-100/70',
  },
  9: {
    box: 9,
    potential: 'High',
    performance: 'High',
    name: 'Box 9: High Pot / High Perf',
    subtext: 'Star talent · Top tier enterprise leaders',
    bgClass: 'bg-emerald-50/60 hover:bg-emerald-50 border-emerald-300',
    badgeClass: 'text-emerald-800 bg-emerald-100/70',
  },
  2: {
    box: 2,
    potential: 'Medium',
    performance: 'Low',
    name: 'Box 2: Mid Pot / Low Perf',
    subtext: 'At risk · Coaching / role realignment',
    bgClass: 'bg-rose-50/40 hover:bg-rose-50 border-rose-200/70',
    badgeClass: 'text-rose-800 bg-rose-100/70',
  },
  5: {
    box: 5,
    potential: 'Medium',
    performance: 'Medium',
    name: 'Box 5: Mid Pot / Solid Perf',
    subtext: 'Core contributors · Solid backbone',
    bgClass: 'bg-slate-50/80 hover:bg-slate-100/80 border-slate-200',
    badgeClass: 'text-slate-800 bg-slate-200/70',
  },
  8: {
    box: 8,
    potential: 'Medium',
    performance: 'High',
    name: 'Box 8: Mid Pot / High Perf',
    subtext: 'High performers · Subject matter experts',
    bgClass: 'bg-teal-50/50 hover:bg-teal-50 border-teal-200/70',
    badgeClass: 'text-teal-800 bg-teal-100/70',
  },
  1: {
    box: 1,
    potential: 'Low',
    performance: 'Low',
    name: 'Box 1: Low Pot / Low Perf',
    subtext: 'Underperformer · Managed exit or redeploy',
    bgClass: 'bg-red-50/50 hover:bg-red-50 border-red-200/70',
    badgeClass: 'text-red-800 bg-red-100/70',
  },
  4: {
    box: 4,
    potential: 'Low',
    performance: 'Medium',
    name: 'Box 4: Low Pot / Solid Perf',
    subtext: 'Reliable steady · Effective specialist',
    bgClass: 'bg-slate-50 hover:bg-slate-100/60 border-slate-200',
    badgeClass: 'text-slate-700 bg-slate-200/60',
  },
  7: {
    box: 7,
    potential: 'Low',
    performance: 'High',
    name: 'Box 7: Low Pot / High Perf',
    subtext: 'Strong ICs · Deep domain mastery',
    bgClass: 'bg-indigo-50/40 hover:bg-indigo-50 border-indigo-200/70',
    badgeClass: 'text-indigo-800 bg-indigo-100/70',
  },
};

export const NineBoxGrid: React.FC<NineBoxGridProps> = ({
  leaders,
  onUpdateLeader,
  onAddLeader,
  onDeleteLeader,
}) => {
  const [selectedLeader, setSelectedLeader] = useState<TalentLeader | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newLeader, setNewLeader] = useState<Omit<TalentLeader, 'id'>>({
    name: '',
    title: '',
    department: 'Engineering',
    box: 5,
    retentionRisk: 'Low',
    successionReadiness: '1-2 Years',
    notes: '',
  });

  const getLeadersForBox = (boxNum: number) => {
    return leaders.filter((l) => l.box === boxNum);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeader.name.trim()) return;
    onAddLeader(newLeader);
    setNewLeader({
      name: '',
      title: '',
      department: 'Engineering',
      box: 5,
      retentionRisk: 'Low',
      successionReadiness: '1-2 Years',
      notes: '',
    });
    setIsAdding(false);
  };

  const renderBox = (boxId: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9) => {
    const meta = BOX_DEFINITIONS[boxId];
    const boxLeaders = getLeadersForBox(boxId);

    return (
      <div
        key={boxId}
        className={`rounded-lg border p-3 flex flex-col justify-between transition-colors min-h-[140px] ${meta.bgClass}`}
      >
        <div>
          <div className="flex items-start justify-between gap-1 mb-1">
            <span className="text-xs font-semibold text-slate-800">
              {meta.name}
            </span>
            <span className="text-[11px] font-mono tabular-nums text-slate-500">
              {boxLeaders.length}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mb-2 leading-tight">
            {meta.subtext}
          </p>

          <div className="space-y-1.5">
            {boxLeaders.map((leader) => (
              <div
                key={leader.id}
                onClick={() => setSelectedLeader(leader)}
                className="group flex items-center justify-between p-1.5 bg-white/90 hover:bg-white rounded border border-slate-200/80 shadow-2xs cursor-pointer text-xs transition-all"
              >
                <div className="truncate pr-1">
                  <span className="font-medium text-slate-900 block truncate">
                    {leader.name}
                  </span>
                  <span className="text-[10px] text-slate-500 block truncate">
                    {leader.title}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {leader.retentionRisk === 'High' && (
                    <span
                      title="High Retention Risk"
                      className="w-2 h-2 rounded-full bg-rose-500"
                    />
                  )}
                  {leader.successionReadiness === 'Ready Now' && (
                    <span title="Ready Now">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                  )}
                  <Edit2 className="w-3 h-3 text-slate-400 group-hover:text-slate-700" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setNewLeader((prev) => ({ ...prev, box: boxId }));
            setIsAdding(true);
          }}
          className="mt-2 text-[11px] font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1 py-1"
        >
          <UserPlus className="w-3 h-3" />
          <span>Add Leader</span>
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Click any leader to adjust box placement, succession timeline, or retention notes.
        </p>
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200/70 transition-colors"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Add Leader to 9-Box</span>
        </button>
      </div>

      {/* The 9-Box Matrix */}
      <div className="bg-white p-3 sm:p-4 rounded-lg border border-slate-200 overflow-x-auto">
        <div className="min-w-[620px]">
          {/* Header row: Performance levels */}
          <div className="grid grid-cols-[80px_1fr_1fr_1fr] gap-2 mb-2">
            <div />
            <div className="text-center font-semibold text-xs text-slate-700 pb-1 border-b border-slate-200">
              Low Performance
            </div>
            <div className="text-center font-semibold text-xs text-slate-700 pb-1 border-b border-slate-200">
              Medium Performance
            </div>
            <div className="text-center font-semibold text-xs text-slate-700 pb-1 border-b border-slate-200">
              High Performance
            </div>
          </div>

          {/* Row 1: High Potential (Boxes 3, 6, 9) */}
          <div className="grid grid-cols-[80px_1fr_1fr_1fr] gap-2 mb-2">
            <div className="flex flex-col justify-center items-center text-center pr-2">
              <span className="font-semibold text-xs text-slate-800">High</span>
              <span className="text-[10px] text-slate-400">Potential</span>
            </div>
            {renderBox(3)}
            {renderBox(6)}
            {renderBox(9)}
          </div>

          {/* Row 2: Medium Potential (Boxes 2, 5, 8) */}
          <div className="grid grid-cols-[80px_1fr_1fr_1fr] gap-2 mb-2">
            <div className="flex flex-col justify-center items-center text-center pr-2">
              <span className="font-semibold text-xs text-slate-800">Medium</span>
              <span className="text-[10px] text-slate-400">Potential</span>
            </div>
            {renderBox(2)}
            {renderBox(5)}
            {renderBox(8)}
          </div>

          {/* Row 3: Low Potential (Boxes 1, 4, 7) */}
          <div className="grid grid-cols-[80px_1fr_1fr_1fr] gap-2">
            <div className="flex flex-col justify-center items-center text-center pr-2">
              <span className="font-semibold text-xs text-slate-800">Low</span>
              <span className="text-[10px] text-slate-400">Potential</span>
            </div>
            {renderBox(1)}
            {renderBox(4)}
            {renderBox(7)}
          </div>
        </div>
      </div>

      {/* Edit Leader Modal */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-slate-200 max-w-lg w-full p-5 shadow-xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Edit Talent Profile: {selectedLeader.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedLeader.title} · {selectedLeader.department}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">
                  9-Box Placement
                </label>
                <select
                  value={selectedLeader.box}
                  onChange={(e) =>
                    setSelectedLeader({
                      ...selectedLeader,
                      box: Number(e.target.value) as TalentLeader['box'],
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                >
                  <option value={9}>Box 9: High Pot / High Perf (Star)</option>
                  <option value={6}>Box 6: High Pot / Solid Perf (Future Leader)</option>
                  <option value={3}>Box 3: High Pot / Low Perf (Emerging)</option>
                  <option value={8}>Box 8: Mid Pot / High Perf (Specialist)</option>
                  <option value={5}>Box 5: Mid Pot / Solid Perf (Core)</option>
                  <option value={2}>Box 2: Mid Pot / Low Perf (At Risk)</option>
                  <option value={7}>Box 7: Low Pot / High Perf (Strong IC)</option>
                  <option value={4}>Box 4: Low Pot / Solid Perf (Reliable)</option>
                  <option value={1}>Box 1: Low Pot / Low Perf (Exit/Redeploy)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">
                  Succession Readiness
                </label>
                <select
                  value={selectedLeader.successionReadiness}
                  onChange={(e) =>
                    setSelectedLeader({
                      ...selectedLeader,
                      successionReadiness: e.target
                        .value as TalentLeader['successionReadiness'],
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                >
                  <option value="Ready Now">Ready Now</option>
                  <option value="1-2 Years">Ready in 1-2 Years</option>
                  <option value="3+ Years">Ready in 3+ Years</option>
                  <option value="Specialist Track">Specialist / Individual Track</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">
                  Retention / Loss Risk
                </label>
                <select
                  value={selectedLeader.retentionRisk}
                  onChange={(e) =>
                    setSelectedLeader({
                      ...selectedLeader,
                      retentionRisk: e.target
                        .value as TalentLeader['retentionRisk'],
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                >
                  <option value="Low">Low Risk</option>
                  <option value="Medium">Medium Risk</option>
                  <option value="High">High Risk (Flight Concern)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={selectedLeader.department}
                  onChange={(e) =>
                    setSelectedLeader({
                      ...selectedLeader,
                      department: e.target.value,
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-slate-600 font-medium mb-1">
                  Development Notes & Calibration Evidence
                </label>
                <textarea
                  rows={3}
                  value={selectedLeader.notes}
                  onChange={(e) =>
                    setSelectedLeader({
                      ...selectedLeader,
                      notes: e.target.value,
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                  placeholder="Record evidence, development assignments, or mentorship needs..."
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  onDeleteLeader(selectedLeader.id);
                  setSelectedLeader(null);
                }}
                className="text-xs text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Leader</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedLeader(null)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded border border-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateLeader(selectedLeader);
                    setSelectedLeader(null);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded shadow-xs"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Leader Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateSubmit}
            className="bg-white rounded-lg border border-slate-200 max-w-lg w-full p-5 shadow-xl space-y-4"
          >
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Add Leader to 9-Box Talent Matrix
                </h3>
                <p className="text-xs text-slate-500">
                  Assign performance and potential ratings with succession timeline.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-slate-600 font-medium mb-1">
                  Leader Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maria Santos"
                  value={newLeader.name}
                  onChange={(e) =>
                    setNewLeader({ ...newLeader, name: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                />
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label className="block text-slate-600 font-medium mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Director of Finance"
                  value={newLeader.title}
                  onChange={(e) =>
                    setNewLeader({ ...newLeader, title: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">
                  Target 9-Box
                </label>
                <select
                  value={newLeader.box}
                  onChange={(e) =>
                    setNewLeader({
                      ...newLeader,
                      box: Number(e.target.value) as TalentLeader['box'],
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                >
                  <option value={9}>Box 9: High Pot / High Perf (Star)</option>
                  <option value={6}>Box 6: High Pot / Solid Perf (Future Leader)</option>
                  <option value={3}>Box 3: High Pot / Low Perf (Emerging)</option>
                  <option value={8}>Box 8: Mid Pot / High Perf (Specialist)</option>
                  <option value={5}>Box 5: Mid Pot / Solid Perf (Core)</option>
                  <option value={2}>Box 2: Mid Pot / Low Perf (At Risk)</option>
                  <option value={7}>Box 7: Low Pot / High Perf (Strong IC)</option>
                  <option value={4}>Box 4: Low Pot / Solid Perf (Reliable)</option>
                  <option value={1}>Box 1: Low Pot / Low Perf (Exit/Redeploy)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">
                  Readiness Horizon
                </label>
                <select
                  value={newLeader.successionReadiness}
                  onChange={(e) =>
                    setNewLeader({
                      ...newLeader,
                      successionReadiness: e.target
                        .value as TalentLeader['successionReadiness'],
                    })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                >
                  <option value="Ready Now">Ready Now</option>
                  <option value="1-2 Years">1-2 Years</option>
                  <option value="3+ Years">3+ Years</option>
                  <option value="Specialist Track">Specialist Track</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-slate-600 font-medium mb-1">
                  Development Notes
                </label>
                <textarea
                  rows={2}
                  value={newLeader.notes}
                  onChange={(e) =>
                    setNewLeader({ ...newLeader, notes: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-blue-500"
                  placeholder="Key accomplishments, stretch projects, or risks..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded border border-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded shadow-xs"
              >
                Add to Grid
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
