import React, { useState } from 'react';
import {
  HRMetricItem,
  HRMetricChartData,
  StakeholderMapItem,
  ChangeReadinessQuestion,
  BusinessCase,
  InfluenceInterestGridItem,
  MeetingCadenceItem,
} from '../types/hrbp';
import { DayCard } from './DayCard';
import { useCurrency } from '../lib/currency';
import {
  Plus,
  Trash2,
  Info,
  TrendingUp,
  TrendingDown,
  Minus,
  Award,
  Download,
  FileCheck2,
  FileText,
  UserCheck,
  CheckCircle,
  HelpCircle,
  BarChart3,
  Building,
  Target,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';

interface Week4ViewProps {
  completedDays: Record<number, boolean>;
  openCards: Record<number, boolean>;
  toggleDayComplete: (day: number) => void;
  toggleCardOpen: (day: number) => void;
  // Day 16
  hrMetrics: HRMetricItem[];
  setHrMetrics: React.Dispatch<React.SetStateAction<HRMetricItem[]>>;
  chartData: HRMetricChartData[];
  // Day 17
  stakeholders: StakeholderMapItem[];
  setStakeholders: React.Dispatch<React.SetStateAction<StakeholderMapItem[]>>;
  changeReadinessQuestions: ChangeReadinessQuestion[];
  setChangeReadinessQuestions: React.Dispatch<React.SetStateAction<ChangeReadinessQuestion[]>>;
  // Day 18
  businessCase: BusinessCase;
  setBusinessCase: React.Dispatch<React.SetStateAction<BusinessCase>>;
  // Day 19
  gridItems: InfluenceInterestGridItem[];
  setGridItems: React.Dispatch<React.SetStateAction<InfluenceInterestGridItem[]>>;
  meetingCadence: MeetingCadenceItem[];
  setMeetingCadence: React.Dispatch<React.SetStateAction<MeetingCadenceItem[]>>;
  // Day 20 Full Workspace Data for Playbook Export
  allWorkspaceData: any;
}

export const Week4View: React.FC<Week4ViewProps> = ({
  completedDays,
  openCards,
  toggleDayComplete,
  toggleCardOpen,
  hrMetrics,
  setHrMetrics,
  chartData,
  stakeholders,
  setStakeholders,
  changeReadinessQuestions,
  setChangeReadinessQuestions,
  businessCase,
  setBusinessCase,
  gridItems,
  setGridItems,
  meetingCadence,
  setMeetingCadence,
  allWorkspaceData,
}) => {
  const { formatCurrency, currency } = useCurrency();
  const [learnerName, setLearnerName] = useState('Deepak Wagh');
  const [selectedQuadrant, setSelectedQuadrant] = useState<InfluenceInterestGridItem['quadrant']>('manage-closely');
  const [newStakeholderName, setNewStakeholderName] = useState('');
  const [newStakeholderRole, setNewStakeholderRole] = useState('');

  // Overall 20-Day Progress
  const totalCompletedDays = Object.values(completedDays).filter(Boolean).length;
  const overallProgressPct = Math.round((totalCompletedDays / 20) * 100);

  // Day 17 Change Readiness Score
  const totalReadinessScore = changeReadinessQuestions.reduce((sum, q) => sum + q.score, 0);
  const readinessTier =
    totalReadinessScore > 40
      ? { label: 'Ready', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' }
      : totalReadinessScore >= 25
      ? { label: 'Partially Ready', color: 'bg-amber-100 text-amber-800 border-amber-300' }
      : { label: 'Not Ready', color: 'bg-rose-100 text-rose-800 border-rose-300' };

  // Handlers for Day 16
  const handleUpdateHRMetric = (id: string, field: keyof HRMetricItem, val: any) => {
    setHrMetrics(hrMetrics.map((m) => (m.id === id ? { ...m, [field]: val } : m)));
  };

  // Handlers for Day 17
  const handleAddStakeholder = () => {
    const newSh: StakeholderMapItem = {
      id: `sh-${Date.now()}`,
      name: 'New Stakeholder',
      role: 'Business Unit Head',
      influence: 'Med',
      impact: 'Med',
      sentiment: 'Neutral',
      engagementStrategy: 'Schedule biweekly alignment',
      lastContactDate: new Date().toISOString().split('T')[0],
    };
    setStakeholders([...stakeholders, newSh]);
  };

  const handleUpdateStakeholder = (id: string, field: keyof StakeholderMapItem, val: any) => {
    setStakeholders(stakeholders.map((s) => (s.id === id ? { ...s, [field]: val } : s)));
  };

  const handleDeleteStakeholder = (id: string) => {
    setStakeholders(stakeholders.filter((s) => s.id !== id));
  };

  const handleUpdateChangeScore = (id: string, score: number) => {
    setChangeReadinessQuestions(
      changeReadinessQuestions.map((q) => (q.id === id ? { ...q, score } : q))
    );
  };

  // Handlers for Day 18 (Business Case)
  const handleUpdateOption = (id: string, field: string, val: any) => {
    setBusinessCase({
      ...businessCase,
      options: businessCase.options.map((opt) => (opt.id === id ? { ...opt, [field]: val } : opt)),
    });
  };

  // Handlers for Day 19 (Grid & Cadence)
  const handleAddGridItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStakeholderName.trim()) return;
    const newItem: InfluenceInterestGridItem = {
      id: `gi-${Date.now()}`,
      name: newStakeholderName.trim(),
      role: newStakeholderRole.trim() || 'Key Contributor',
      quadrant: selectedQuadrant,
    };
    setGridItems([...gridItems, newItem]);
    setNewStakeholderName('');
    setNewStakeholderRole('');
  };

  const handleDeleteGridItem = (id: string) => {
    setGridItems(gridItems.filter((g) => g.id !== id));
  };

  const handleAddMeetingCadence = () => {
    const newMc: MeetingCadenceItem = {
      id: `mc-${Date.now()}`,
      stakeholder: 'Stakeholder Name',
      frequency: 'Monthly',
      format: '1:1',
      keyMetricsToShare: 'Team performance, headcount gap, ER trends',
      lastMeetingDate: new Date().toISOString().split('T')[0],
      nextMeetingDate: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0],
    };
    setMeetingCadence([...meetingCadence, newMc]);
  };

  const handleUpdateMeetingCadence = (id: string, field: keyof MeetingCadenceItem, val: any) => {
    setMeetingCadence(meetingCadence.map((m) => (m.id === id ? { ...m, [field]: val } : m)));
  };

  const handleDeleteMeetingCadence = (id: string) => {
    setMeetingCadence(meetingCadence.filter((m) => m.id !== id));
  };

  // Day 20: Playbook CSV Generation
  const handleGeneratePlaybook = () => {
    let csv = '=== 4-WEEK HRBP CAPABILITY MASTER PLAYBOOK ===\n\n';

    // Day 16: HR Metrics
    csv += '--- DAY 16: CORE PEOPLE ANALYTICS METRICS ---\n';
    csv += 'Metric,Current Value,Target,Trend,Status\n';
    hrMetrics.forEach((m) => {
      csv += `"${m.metric}","${m.currentValueDisplay}","${m.targetDisplay}","${m.trend}","${m.status}"\n`;
    });

    // Day 17: Stakeholder Map
    csv += '\n--- DAY 17: CHANGE MANAGEMENT STAKEHOLDER MAP ---\n';
    csv += 'Name,Role,Influence,Impact,Sentiment,Strategy,Last Contact\n';
    stakeholders.forEach((s) => {
      csv += `"${s.name}","${s.role}","${s.influence}","${s.impact}","${s.sentiment}","${s.engagementStrategy}","${s.lastContactDate}"\n`;
    });

    // Day 18: Business Case
    csv += '\n--- DAY 18: HR BUSINESS CASE ---\n';
    csv += `Problem Statement: "${businessCase.problemStatement}"\n`;
    csv += 'Option,Cost (INR),Benefit (INR),Net Benefit,ROI %,Risk\n';
    businessCase.options.forEach((opt) => {
      const net = opt.benefitINR - opt.costINR;
      const roi = opt.costINR > 0 ? Math.round((net / opt.costINR) * 100) : 0;
      csv += `"${opt.label}",${opt.costINR},${opt.benefitINR},${net},${roi}%,"${opt.risk}"\n`;
    });
    csv += `Recommendation: "${businessCase.recommendation}"\n`;
    csv += `Approval Status: "${businessCase.approvalStatus}"\n`;

    // Day 19: Cadence
    csv += '\n--- DAY 19: STAKEHOLDER MEETING CADENCE ---\n';
    csv += 'Stakeholder,Frequency,Format,Metrics to Share,Last Meeting,Next Meeting\n';
    meetingCadence.forEach((m) => {
      csv += `"${m.stakeholder}","${m.frequency}","${m.format}","${m.keyMetricsToShare}","${m.lastMeetingDate}","${m.nextMeetingDate}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `HRBP_Master_Playbook_20Days_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // Day 20: PDF Certificate Generation with jsPDF
  const handleGenerateCertificate = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'pt',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Outer Border
    doc.setDrawColor(37, 99, 235); // Blue
    doc.setLineWidth(5);
    doc.rect(20, 20, pageWidth - 40, pageHeight - 40);

    // Inner Border
    doc.setDrawColor(203, 213, 225); // Slate
    doc.setLineWidth(1);
    doc.rect(28, 28, pageWidth - 56, pageHeight - 56);

    // Corner Ornaments
    doc.setFillColor(37, 99, 235);
    doc.circle(40, 40, 6, 'F');
    doc.circle(pageWidth - 40, 40, 6, 'F');
    doc.circle(40, pageHeight - 40, 6, 'F');
    doc.circle(pageWidth - 40, pageHeight - 40, 6, 'F');

    // Header Text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(100, 116, 139);
    doc.text('HRBP STRATEGIC EXCELLENCE ACADEMY', pageWidth / 2, 90, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(32);
    doc.setTextColor(15, 23, 42);
    doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 140, { align: 'center' });

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(15);
    doc.setTextColor(100, 116, 139);
    doc.text('This is proudly presented to', pageWidth / 2, 185, { align: 'center' });

    // Recipient Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.setTextColor(37, 99, 235);
    doc.text((learnerName || 'Learner').toUpperCase(), pageWidth / 2, 235, { align: 'center' });

    // Underline for name
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(1.5);
    doc.line(pageWidth / 2 - 160, 245, pageWidth / 2 + 160, 245);

    // Body
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(51, 65, 85);
    doc.text(
      'for successfully completing the rigorous 4-Week HRBP Capability Program (Days 1–20)',
      pageWidth / 2,
      285,
      { align: 'center' }
    );
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Demonstrating mastery in Strategic Partnering, Talent Architecture, Case Governance, Analytics & Capstone Strategy.',
      pageWidth / 2,
      310,
      { align: 'center' }
    );

    // Date & Signatures
    const dateStr = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Date line
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(dateStr, 140, 430);
    doc.setLineWidth(1);
    doc.setDrawColor(148, 163, 184);
    doc.line(100, 415, 220, 415);
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Award Date', 160, 445, { align: 'center' });

    // Seal in Center
    doc.setFillColor(239, 246, 255);
    doc.circle(pageWidth / 2, 410, 32, 'F');
    doc.setDrawColor(37, 99, 235);
    doc.circle(pageWidth / 2, 410, 32, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(37, 99, 235);
    doc.text('VERIFIED', pageWidth / 2, 408, { align: 'center' });
    doc.text('HRBP 2026', pageWidth / 2, 420, { align: 'center' });

    // Signature Line
    doc.line(pageWidth - 220, 415, pageWidth - 100, 415);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text('Program Director', pageWidth - 160, 430, { align: 'center' });
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Executive Faculty Sign-off', pageWidth - 160, 445, { align: 'center' });

    doc.save(`HRBP_Completion_Certificate_${learnerName.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="space-y-4">
      {/* Week Header */}
      <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200 shadow-xs mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Week 4: Analytics, Strategy &amp; Capstone
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Focus: advanced HR metrics &amp; trend charts, change management &amp; readiness scoring, business case ROI writing, stakeholder influence-interest matrix, and final 20-day playbook synthesis.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-500">
            <span>Days 16 through 20</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* ========================================================= */}
        {/* DAY 16: People Analytics Fundamentals */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={16}
          title="People Analytics Fundamentals"
          badgeText="Core Metrics &amp; 6-Month Trends"
          isComplete={!!completedDays[16]}
          isOpen={!!openCards[16]}
          onToggleComplete={() => toggleDayComplete(16)}
          onToggleOpen={() => toggleCardOpen(16)}
        >
          <div className="space-y-4">
            {/* Trend Bar Chart */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                    <span>6-Month People Analytics Trajectory</span>
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Comparing Cost per Hire and Revenue per Employee across recent performance cycles.
                  </p>
                </div>
              </div>

              <div className="h-56 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 10 }} tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`} />
                    <Tooltip
                      formatter={(val: any) => formatCurrency(Number(val))}
                      contentStyle={{ backgroundColor: '#ffffff', borderRadius: '6px', fontSize: '11px', border: '1px solid #cbd5e1' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
                    <Bar dataKey="costPerHireINR" name="Cost per Hire" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="revenuePerEmpINR" name="Revenue per Employee" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Metrics Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                HR Metrics Executive Dashboard
              </h4>
              <p className="text-xs text-slate-500">
                Quarterly KPI benchmarking against enterprise targets with directional trend indicators.
              </p>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[200px]">Strategic People Metric</th>
                      <th className="p-2 text-right min-w-[130px]">Current Value</th>
                      <th className="p-2 text-right min-w-[130px]">Target</th>
                      <th className="p-2 text-center w-20">Trend</th>
                      <th className="p-2 text-center w-28">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {hrMetrics.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">{row.metric}</td>
                        <td className="p-2 text-right font-mono font-bold text-slate-900 tabular-nums">
                          {row.currentValueDisplay}
                        </td>
                        <td className="p-2 text-right font-mono text-slate-500 tabular-nums">
                          {row.targetDisplay}
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              const next = row.trend === 'up' ? 'down' : row.trend === 'down' ? 'flat' : 'up';
                              handleUpdateHRMetric(row.id, 'trend', next);
                            }}
                            className="p-1 rounded hover:bg-slate-100"
                          >
                            {row.trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-600 inline" />}
                            {row.trend === 'down' && <TrendingDown className="w-4 h-4 text-rose-600 inline" />}
                            {row.trend === 'flat' && <Minus className="w-4 h-4 text-slate-400 inline" />}
                          </button>
                        </td>
                        <td className="p-2 text-center">
                          <select
                            value={row.status}
                            onChange={(e) => handleUpdateHRMetric(row.id, 'status', e.target.value)}
                            className={`px-2 py-0.5 rounded text-xs font-semibold border ${
                              row.status === 'On Track'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : row.status === 'At Risk'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            <option value="On Track">On Track</option>
                            <option value="At Risk">At Risk</option>
                            <option value="Critical">Critical</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 17: Change Management */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={17}
          title="Change Management"
          badgeText="Stakeholder Map &amp; Readiness Audit"
          isComplete={!!completedDays[17]}
          isOpen={!!openCards[17]}
          onToggleComplete={() => toggleDayComplete(17)}
          onToggleOpen={() => toggleCardOpen(17)}
        >
          <div className="space-y-4">
            {/* Change Readiness Assessment */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Change Readiness Assessment (10 Strategic Canons)
                  </h4>
                  <p className="text-xs text-slate-500">
                    Rate each dimension 1 to 5 to determine overall readiness score.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Score</span>
                    <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                      {totalReadinessScore} / 50
                    </span>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-xs font-bold border ${readinessTier.color}`}>
                    {readinessTier.label}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {changeReadinessQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-2.5 rounded border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-2"
                  >
                    <div className="pr-1">
                      <span className="font-semibold text-slate-800 block text-[11px] leading-tight">
                        {idx + 1}. {q.question}
                      </span>
                      <span className="text-[10px] text-slate-400">{q.category}</span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleUpdateChangeScore(q.id, val)}
                          className={`w-6 h-6 rounded text-xs font-mono font-bold transition-colors ${
                            q.score === val
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-500 pt-1">
                Readiness Thresholds: <strong>Ready (&gt; 40)</strong> · <strong>Partially Ready (25–40)</strong> · <strong>Not Ready (&lt; 25)</strong>.
              </p>
            </div>

            {/* Stakeholder Map */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Transformation Stakeholder Map
                  </h4>
                  <p className="text-xs text-slate-500">
                    Classify influence, impact, and sentiment to design targeted communication tactics.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddStakeholder}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Stakeholder</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[140px]">Stakeholder</th>
                      <th className="p-2 min-w-[140px]">Role / Organization</th>
                      <th className="p-2 text-center w-24">Influence</th>
                      <th className="p-2 text-center w-24">Impact</th>
                      <th className="p-2 text-center w-28">Sentiment</th>
                      <th className="p-2 min-w-[220px]">Engagement Strategy</th>
                      <th className="p-2 w-24 font-mono text-[11px]">Last Contact</th>
                      <th className="p-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {stakeholders.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">
                          <input
                            type="text"
                            value={row.name}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'name', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs font-medium"
                          />
                        </td>
                        <td className="p-2 text-slate-600">
                          <input
                            type="text"
                            value={row.role}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'role', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <select
                            value={row.influence}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'influence', e.target.value)}
                            className="px-1 py-0.5 rounded text-xs border border-slate-200"
                          >
                            <option value="High">High</option>
                            <option value="Med">Med</option>
                            <option value="Low">Low</option>
                          </select>
                        </td>
                        <td className="p-2 text-center">
                          <select
                            value={row.impact}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'impact', e.target.value)}
                            className="px-1 py-0.5 rounded text-xs border border-slate-200"
                          >
                            <option value="High">High</option>
                            <option value="Med">Med</option>
                            <option value="Low">Low</option>
                          </select>
                        </td>
                        <td className="p-2 text-center">
                          <select
                            value={row.sentiment}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'sentiment', e.target.value)}
                            className={`px-1.5 py-0.5 rounded text-xs font-semibold border ${
                              row.sentiment === 'Champion'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : row.sentiment === 'Supporter'
                                ? 'bg-blue-50 text-blue-800 border-blue-200'
                                : row.sentiment === 'Resistor' || row.sentiment === 'Blocker'
                                ? 'bg-rose-50 text-rose-800 border-rose-200'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            <option value="Champion">Champion</option>
                            <option value="Supporter">Supporter</option>
                            <option value="Neutral">Neutral</option>
                            <option value="Resistor">Resistor</option>
                            <option value="Blocker">Blocker</option>
                          </select>
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.engagementStrategy}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'engagementStrategy', e.target.value)}
                            placeholder="Tactical touchpoints & meetings..."
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs text-slate-700"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="date"
                            value={row.lastContactDate}
                            onChange={(e) => handleUpdateStakeholder(row.id, 'lastContactDate', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteStakeholder(row.id)}
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 18: HR Business Case Writing */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={18}
          title="HR Business Case Writing"
          badgeText="Financial ROI &amp; Payback Simulation"
          isComplete={!!completedDays[18]}
          isOpen={!!openCards[18]}
          onToggleComplete={() => toggleDayComplete(18)}
          onToggleOpen={() => toggleCardOpen(18)}
        >
          <div className="space-y-4">
            {/* Problem Statement */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1.5">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                Executive Problem Statement
              </label>
              <textarea
                rows={2}
                value={businessCase.problemStatement}
                onChange={(e) => setBusinessCase({ ...businessCase, problemStatement: e.target.value })}
                className="w-full p-2 text-xs border border-slate-200 rounded focus:outline-blue-500 text-slate-800"
                placeholder="Describe current bottleneck, metric erosion, and business impact..."
              />
            </div>

            {/* Options Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Options Financial Modeling &amp; ROI Comparison
              </h4>
              <p className="text-xs text-slate-500">
                Formula: Net Benefit = Benefit - Cost | ROI % = (Benefit - Cost) / Cost × 100 | Payback Period = (Cost / Benefit) × 12 months.
              </p>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[160px]">Strategic Option</th>
                      <th className="p-2 min-w-[200px]">Description</th>
                      <th className="p-2 text-right min-w-[110px]">Cost</th>
                      <th className="p-2 text-right min-w-[110px]">Annual Benefit</th>
                      <th className="p-2 text-right min-w-[110px]">Net Benefit</th>
                      <th className="p-2 text-center min-w-[90px]">ROI %</th>
                      <th className="p-2 text-center min-w-[100px]">Payback Period</th>
                      <th className="p-2 min-w-[180px]">Operational Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {businessCase.options.map((opt) => {
                      const net = opt.benefitINR - opt.costINR;
                      const roi = opt.costINR > 0 ? Math.round((net / opt.costINR) * 100) : 0;
                      const paybackMonths = opt.benefitINR > 0 && opt.costINR > 0
                        ? ((opt.costINR / opt.benefitINR) * 12).toFixed(1)
                        : opt.costINR === 0
                        ? '0'
                        : 'N/A';

                      return (
                        <tr key={opt.id} className="hover:bg-slate-50/80">
                          <td className="p-2 font-bold text-slate-900">{opt.label}</td>
                          <td className="p-2 text-slate-600">
                            <textarea
                              rows={2}
                              value={opt.description}
                              onChange={(e) => handleUpdateOption(opt.id, 'description', e.target.value)}
                              className="w-full p-1 rounded border border-transparent hover:border-slate-300 text-xs"
                            />
                          </td>
                          <td className="p-2 text-right">
                            <input
                              type="number"
                              step="50000"
                              value={opt.costINR}
                              onChange={(e) => handleUpdateOption(opt.id, 'costINR', Number(e.target.value))}
                              className="w-24 px-1 py-0.5 text-right font-mono text-xs border border-slate-200 rounded"
                            />
                            <span className="block text-[10px] text-slate-400 font-mono">
                              {formatCurrency(opt.costINR)}
                            </span>
                          </td>
                          <td className="p-2 text-right">
                            <input
                              type="number"
                              step="50000"
                              value={opt.benefitINR}
                              onChange={(e) => handleUpdateOption(opt.id, 'benefitINR', Number(e.target.value))}
                              className="w-24 px-1 py-0.5 text-right font-mono text-xs border border-slate-200 rounded font-semibold text-emerald-700"
                            />
                            <span className="block text-[10px] text-slate-400 font-mono">
                              {formatCurrency(opt.benefitINR)}
                            </span>
                          </td>
                          <td className="p-2 text-right font-mono font-bold tabular-nums">
                            <span className={net >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                              {formatCurrency(net)}
                            </span>
                          </td>
                          <td className="p-2 text-center font-mono font-bold tabular-nums">
                            <span className={roi > 0 ? 'text-emerald-700' : 'text-slate-500'}>
                              {roi > 0 ? `+${roi}%` : `${roi}%`}
                            </span>
                          </td>
                          <td className="p-2 text-center font-mono text-slate-700 font-semibold">
                            {paybackMonths !== 'N/A' && paybackMonths !== '0' ? `${paybackMonths} Mo` : paybackMonths}
                          </td>
                          <td className="p-2 text-slate-600">
                            <input
                              type="text"
                              value={opt.risk}
                              onChange={(e) => handleUpdateOption(opt.id, 'risk', e.target.value)}
                              className="w-full p-1 rounded border border-transparent hover:border-slate-300 text-xs"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recommendation & Status */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Final Recommendation for Executive Committee
                </label>
                <input
                  type="text"
                  value={businessCase.recommendation}
                  onChange={(e) => setBusinessCase({ ...businessCase, recommendation: e.target.value })}
                  className="w-full p-1.5 text-xs border border-slate-300 rounded focus:outline-blue-500 text-slate-800"
                />
              </div>

              <div className="sm:w-44 shrink-0">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Approval Status
                </label>
                <select
                  value={businessCase.approvalStatus}
                  onChange={(e) =>
                    setBusinessCase({
                      ...businessCase,
                      approvalStatus: e.target.value as BusinessCase['approvalStatus'],
                    })
                  }
                  className={`w-full p-1.5 rounded text-xs font-bold border ${
                    businessCase.approvalStatus === 'Approved'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : businessCase.approvalStatus === 'Submitted'
                      ? 'bg-blue-50 text-blue-800 border-blue-300'
                      : 'bg-slate-50 text-slate-700 border-slate-300'
                  }`}
                >
                  <option value="Draft">Draft</option>
                  <option value="Submitted">Submitted to Execs</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 19: HRBP Stakeholder Management */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={19}
          title="HRBP Stakeholder Management"
          badgeText="2x2 Influence Grid &amp; Meeting Cadence"
          isComplete={!!completedDays[19]}
          isOpen={!!openCards[19]}
          onToggleComplete={() => toggleDayComplete(19)}
          onToggleOpen={() => toggleCardOpen(19)}
        >
          <div className="space-y-4">
            {/* 2x2 Matrix */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Influence vs Interest 2x2 Matrix
                  </h4>
                  <p className="text-xs text-slate-500">
                    Map leaders and teams to establish appropriate engagement levels and prevent political derailment.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3.5 rounded-lg border border-slate-200">
                {/* Quadrant 1: Manage Closely (High Inf, High Int) */}
                <div className="p-3 bg-blue-50/60 rounded border border-blue-200/80 space-y-2 min-h-[140px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-blue-900 uppercase tracking-wider">
                      Manage Closely (High Inf / High Int)
                    </span>
                    <span className="text-[10px] text-blue-700 font-mono">
                      {gridItems.filter((i) => i.quadrant === 'manage-closely').length}
                    </span>
                  </div>
                  <p className="text-[10px] text-blue-800">Key decision makers · Involve actively in co-design.</p>
                  <div className="space-y-1">
                    {gridItems
                      .filter((i) => i.quadrant === 'manage-closely')
                      .map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-1 bg-white rounded border border-blue-200/60 text-xs shadow-2xs"
                        >
                          <div>
                            <span className="font-semibold text-slate-900 block text-[11px]">{item.name}</span>
                            <span className="text-[10px] text-slate-500">{item.role}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteGridItem(item.id)}
                            className="text-slate-400 hover:text-red-600 p-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Quadrant 2: Keep Satisfied (High Inf, Low Int) */}
                <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-2 min-h-[140px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                      Keep Satisfied (High Inf / Low Int)
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {gridItems.filter((i) => i.quadrant === 'keep-satisfied').length}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-600">Powerful stakeholders · Keep informed with executive summaries.</p>
                  <div className="space-y-1">
                    {gridItems
                      .filter((i) => i.quadrant === 'keep-satisfied')
                      .map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-1 bg-white rounded border border-slate-200 text-xs shadow-2xs"
                        >
                          <div>
                            <span className="font-semibold text-slate-900 block text-[11px]">{item.name}</span>
                            <span className="text-[10px] text-slate-500">{item.role}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteGridItem(item.id)}
                            className="text-slate-400 hover:text-red-600 p-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Quadrant 3: Keep Informed (Low Inf, High Int) */}
                <div className="p-3 bg-teal-50/60 rounded border border-teal-200/80 space-y-2 min-h-[140px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-teal-900 uppercase tracking-wider">
                      Keep Informed (Low Inf / High Int)
                    </span>
                    <span className="text-[10px] text-teal-700 font-mono">
                      {gridItems.filter((i) => i.quadrant === 'keep-informed').length}
                    </span>
                  </div>
                  <p className="text-[10px] text-teal-800">Passionate groups · Leverage as feedback sounding boards.</p>
                  <div className="space-y-1">
                    {gridItems
                      .filter((i) => i.quadrant === 'keep-informed')
                      .map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-1 bg-white rounded border border-teal-200/60 text-xs shadow-2xs"
                        >
                          <div>
                            <span className="font-semibold text-slate-900 block text-[11px]">{item.name}</span>
                            <span className="text-[10px] text-slate-500">{item.role}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteGridItem(item.id)}
                            className="text-slate-400 hover:text-red-600 p-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Quadrant 4: Monitor (Low Inf, Low Int) */}
                <div className="p-3 bg-slate-100/70 rounded border border-slate-200 space-y-2 min-h-[140px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-700 uppercase tracking-wider">
                      Monitor (Low Inf / Low Int)
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {gridItems.filter((i) => i.quadrant === 'monitor').length}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500">Low touch · Periodic newsletters or generic briefings.</p>
                  <div className="space-y-1">
                    {gridItems
                      .filter((i) => i.quadrant === 'monitor')
                      .map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-1 bg-white rounded border border-slate-200 text-xs shadow-2xs"
                        >
                          <div>
                            <span className="font-semibold text-slate-900 block text-[11px]">{item.name}</span>
                            <span className="text-[10px] text-slate-500">{item.role}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteGridItem(item.id)}
                            className="text-slate-400 hover:text-red-600 p-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* Add Stakeholder to Grid Form */}
              <form onSubmit={handleAddGridItem} className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <input
                  type="text"
                  placeholder="Stakeholder Name"
                  value={newStakeholderName}
                  onChange={(e) => setNewStakeholderName(e.target.value)}
                  className="px-2 py-1 border border-slate-300 rounded focus:outline-blue-500 w-44"
                />
                <input
                  type="text"
                  placeholder="Role / Title"
                  value={newStakeholderRole}
                  onChange={(e) => setNewStakeholderRole(e.target.value)}
                  className="px-2 py-1 border border-slate-300 rounded focus:outline-blue-500 w-40"
                />
                <select
                  value={selectedQuadrant}
                  onChange={(e) => setSelectedQuadrant(e.target.value as any)}
                  className="px-2 py-1 border border-slate-300 rounded bg-white text-xs"
                >
                  <option value="manage-closely">Manage Closely</option>
                  <option value="keep-satisfied">Keep Satisfied</option>
                  <option value="keep-informed">Keep Informed</option>
                  <option value="monitor">Monitor</option>
                </select>
                <button
                  type="submit"
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium shadow-2xs"
                >
                  Place on Grid
                </button>
              </form>
            </div>

            {/* Meeting Cadence Planner */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Meeting Cadence Planner
                  </h4>
                  <p className="text-xs text-slate-500">
                    Define recurring touchpoint rhythms, communication vehicles, and standard metric review templates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddMeetingCadence}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Cadence</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-slate-200 bg-white">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                    <tr>
                      <th className="p-2 min-w-[140px]">Stakeholder Group</th>
                      <th className="p-2 w-28">Frequency</th>
                      <th className="p-2 w-24">Format</th>
                      <th className="p-2 min-w-[220px]">Key Metrics &amp; Agendas</th>
                      <th className="p-2 w-24 font-mono text-[11px]">Last Meeting</th>
                      <th className="p-2 w-24 font-mono text-[11px]">Next Meeting</th>
                      <th className="p-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {meetingCadence.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="p-2 font-medium text-slate-900">
                          <input
                            type="text"
                            value={row.stakeholder}
                            onChange={(e) => handleUpdateMeetingCadence(row.id, 'stakeholder', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs font-medium"
                          />
                        </td>
                        <td className="p-2">
                          <select
                            value={row.frequency}
                            onChange={(e) => handleUpdateMeetingCadence(row.id, 'frequency', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-slate-200 text-xs"
                          >
                            <option value="Weekly">Weekly</option>
                            <option value="Biweekly">Biweekly</option>
                            <option value="Monthly">Monthly</option>
                            <option value="Quarterly">Quarterly</option>
                          </select>
                        </td>
                        <td className="p-2">
                          <select
                            value={row.format}
                            onChange={(e) => handleUpdateMeetingCadence(row.id, 'format', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-slate-200 text-xs"
                          >
                            <option value="1:1">1:1</option>
                            <option value="Team">Team Forum</option>
                            <option value="Email">Email Digest</option>
                            <option value="Report">Slide Deck</option>
                          </select>
                        </td>
                        <td className="p-2 text-slate-600">
                          <input
                            type="text"
                            value={row.keyMetricsToShare}
                            onChange={(e) => handleUpdateMeetingCadence(row.id, 'keyMetricsToShare', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-xs"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="date"
                            value={row.lastMeetingDate}
                            onChange={(e) => handleUpdateMeetingCadence(row.id, 'lastMeetingDate', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="date"
                            value={row.nextMeetingDate}
                            onChange={(e) => handleUpdateMeetingCadence(row.id, 'nextMeetingDate', e.target.value)}
                            className="w-full px-1 py-0.5 rounded border border-transparent hover:border-slate-300 text-[11px] font-mono font-semibold text-blue-700"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteMeetingCadence(row.id)}
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DayCard>

        {/* ========================================================= */}
        {/* DAY 20: Capstone — Build Your HRBP Playbook */}
        {/* ========================================================= */}
        <DayCard
          dayNumber={20}
          title="Capstone — Build Your HRBP Playbook"
          badgeText="Full Program Synthesis &amp; Certificate"
          isComplete={!!completedDays[20]}
          isOpen={!!openCards[20]}
          onToggleComplete={() => toggleDayComplete(20)}
          onToggleOpen={() => toggleCardOpen(20)}
        >
          <div className="space-y-5">
            {/* 20-Day Completion Matrix */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-blue-600" />
                    <span>20-Day HRBP Capability Progress Summary</span>
                  </h4>
                  <p className="text-xs text-slate-500">
                    Comprehensive overview tracking completion status across all four weeks.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                    {overallProgressPct}%
                  </span>
                  <span className="text-xs text-slate-500">
                    ({totalCompletedDays}/20 Days Complete)
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${overallProgressPct}%` }}
                />
              </div>

              {/* 20 Days Matrix Badges */}
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-1.5 pt-1">
                {Array.from({ length: 20 }, (_, i) => i + 1).map((day) => {
                  const done = !!completedDays[day];
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDayComplete(day)}
                      className={`p-2 rounded border text-center transition-all ${
                        done
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block text-[10px] font-bold">D{day}</span>
                      <span className="text-[10px]">{done ? '✓' : '—'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Export Playbook & Certificate Action Strip */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Box 1: Generate My Playbook */}
              <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                    <FileCheck2 className="w-4 h-4 text-blue-600" />
                    <span>Generate My HRBP Playbook</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Compile and export your personalized operational playbook across all 20 module tables into a single consolidated file for leadership review.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleGeneratePlaybook}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded shadow-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Master Playbook (CSV)</span>
                </button>
              </div>

              {/* Box 2: Certificate of Completion */}
              <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>Official Certificate of Completion</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Generate an executive landscape PDF certificate validating your 4-week HRBP Capability Program completion.
                  </p>

                  <div className="mt-2">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Learner Name on Certificate:
                    </label>
                    <input
                      type="text"
                      value={learnerName}
                      onChange={(e) => setLearnerName(e.target.value)}
                      placeholder="e.g. Deepak Wagh"
                      className="w-full px-2.5 py-1 text-xs border border-slate-300 rounded focus:outline-blue-500 font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateCertificate}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded shadow-xs transition-colors"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Generate Certificate (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </DayCard>
      </div>
    </div>
  );
};
