import React, { useState } from 'react';
import { Download, Copy, Printer, Check, FileSpreadsheet, Award, FileCheck } from 'lucide-react';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  exportData: any;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  exportData,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'csv' | 'json' | 'markdown'>('csv');
  const [copied, setCopied] = useState(false);
  const [certLearnerName, setCertLearnerName] = useState('Deepak Wagh');

  if (!isOpen) return null;

  const generateFullCsv = () => {
    let csv = '=== HRBP CAPABILITY PLATFORM - FULL 20-DAY OPERATIONAL EXPORT ===\n\n';

    if (exportData.sourcingRoi) {
      csv += '--- DAY 6: SOURCING MIX ROI TRACKER ---\n';
      csv += 'Role,Location,Channel,Reqs,Qualified,Hires,Channel Cost,Cost Per Hire,Time to Fill,Quality Score,Notes\n';
      exportData.sourcingRoi.forEach((r: any) => {
        const cph = r.hires > 0 ? Math.round(r.channelCost / r.hires) : 0;
        csv += `"${r.role}","${r.location}","${r.channel}",${r.reqs},${r.qualified},${r.hires},${r.channelCost},${cph},${r.timeToFillDays},${r.qualityScore},"${r.notes}"\n`;
      });
    }

    if (exportData.compaRatio) {
      csv += '\n--- DAY 8: COMPA-RATIO COMPENSATION TRACKER ---\n';
      csv += 'Employee,Job Title,Grade,Location,Min,Mid,Max,Base Salary,Compa-Ratio,Risk Notes,Action\n';
      exportData.compaRatio.forEach((r: any) => {
        const compa = r.salaryMid > 0 ? (r.baseSalary / r.salaryMid).toFixed(2) : '1.00';
        csv += `"${r.employee}","${r.title}","${r.gradeLevel}","${r.location}",${r.salaryMin},${r.salaryMid},${r.salaryMax},${r.baseSalary},${compa},"${r.riskNotes}","${r.action}"\n`;
      });
    }

    if (exportData.erCases) {
      csv += '\n--- DAY 11: EMPLOYEE RELATIONS CASE TRACKER ---\n';
      csv += 'Case ID,Employee,Type,Severity,Status,Investigator,Filed Date,Resolved Date,Outcome,Legal Risk\n';
      exportData.erCases.forEach((c: any) => {
        csv += `"${c.caseId}","${c.employeeName}","${c.type}","${c.severity}","${c.status}","${c.investigator}","${c.filedDate}","${c.resolvedDate}","${c.outcome}","${c.legalRisk}"\n`;
      });
    }

    if (exportData.hrMetrics) {
      csv += '\n--- DAY 16: PEOPLE ANALYTICS EXECUTIVE DASHBOARD ---\n';
      csv += 'Metric,Current Value,Target,Trend,Status\n';
      exportData.hrMetrics.forEach((m: any) => {
        csv += `"${m.metric}","${m.currentValueDisplay}","${m.targetDisplay}","${m.trend}","${m.status}"\n`;
      });
    }

    return csv;
  };

  const handleDownload = () => {
    let content = '';
    let mimeType = 'text/plain';
    let filename = `HRBP_Capability_Export_${new Date().toISOString().split('T')[0]}`;

    if (selectedFormat === 'csv') {
      content = generateFullCsv();
      mimeType = 'text/csv;charset=utf-8;';
      filename += '.csv';
      const blob = new Blob([content], { type: mimeType });
      saveAs(blob, filename);
    } else if (selectedFormat === 'json') {
      content = JSON.stringify(exportData, null, 2);
      mimeType = 'application/json';
      filename += '.json';
      const blob = new Blob([content], { type: mimeType });
      saveAs(blob, filename);
    } else {
      content = generateFullCsv();
      filename += '.txt';
      const blob = new Blob([content], { type: mimeType });
      saveAs(blob, filename);
    }
  };

  const handleCopy = () => {
    const text = selectedFormat === 'json' ? JSON.stringify(exportData, null, 2) : generateFullCsv();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCertificate = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'pt',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(5);
    doc.rect(20, 20, pageWidth - 40, pageHeight - 40);

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(1);
    doc.rect(28, 28, pageWidth - 56, pageHeight - 56);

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

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.setTextColor(37, 99, 235);
    doc.text((certLearnerName || 'Learner').toUpperCase(), pageWidth / 2, 235, { align: 'center' });

    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(1.5);
    doc.line(pageWidth / 2 - 160, 245, pageWidth / 2 + 160, 245);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(51, 65, 85);
    doc.text(
      'for successfully completing the 4-Week HRBP Capability Program (Days 1–20)',
      pageWidth / 2,
      285,
      { align: 'center' }
    );

    const dateStr = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(dateStr, 140, 430);
    doc.line(100, 415, 220, 415);
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Award Date', 160, 445, { align: 'center' });

    doc.line(pageWidth - 220, 415, pageWidth - 100, 415);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text('Program Director', pageWidth - 160, 430, { align: 'center' });

    doc.save(`HRBP_Certificate_${certLearnerName.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-lg border border-slate-200 max-w-lg w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-start justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-slate-100 text-slate-700 rounded">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Export &amp; Share HRBP Playbook</h2>
              <p className="text-xs text-slate-500">Download formatted data tables or generate certificates.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-semibold"
          >
            ✕
          </button>
        </div>

        {/* Format Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700">Select Export Format</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'csv', label: 'CSV Table' },
              { id: 'json', label: 'JSON Dataset' },
              { id: 'markdown', label: 'Text Summary' },
            ].map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setSelectedFormat(fmt.id as any)}
                className={`py-2 px-3 text-xs font-medium rounded border transition-colors ${
                  selectedFormat === fmt.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col gap-2 pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Full Playbook (All 20 Days)</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded border border-slate-200"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Dataset to Clipboard'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded border border-slate-200"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Executive Briefing View</span>
          </button>
        </div>

        {/* Certificate Section in Modal */}
        <div className="pt-3 border-t border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Official Completion Certificate (PDF)</span>
          </span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={certLearnerName}
              onChange={(e) => setCertLearnerName(e.target.value)}
              placeholder="Recipient Name (e.g., Deepak Wagh)"
              className="flex-1 px-2.5 py-1.5 text-xs border border-slate-300 rounded focus:outline-blue-500 font-semibold"
            />
            <button
              type="button"
              onClick={handleDownloadCertificate}
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded shadow-xs shrink-0 flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Certificate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
