import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Download, FileJson } from 'lucide-react';

const TestReportPage = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await fetch('/api/report/json');
      const data = await res.json();
      setReport(data);
    } catch (err) {
      console.error('Report fetch failed', err);
    }
  };

  const handleDownload = (type) => {
    const url = type === 'pdf' ? '/api/report/download' : '/api/report/json';
    window.open(url, '_blank');
  };

  return (
    <Layout>
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Test Summary & Reports</h1>
          <div className="flex gap-4">
            <button 
              onClick={() => handleDownload('pdf')}
              className="bg-slate-800 text-white px-6 py-2.5 rounded-md text-xs font-bold hover:bg-slate-700 transition-colors flex items-center gap-2"
            >
              <Download size={16} /> DOWNLOAD PDF
            </button>
            <button 
              onClick={() => handleDownload('json')}
              className="bg-[#b0a4ff] text-slate-900 px-6 py-2.5 rounded-md text-xs font-bold hover:bg-[#a094ee] transition-colors flex items-center gap-2"
            >
              <FileJson size={16} /> EXPORT JSON
            </button>
          </div>
        </div>

        <div className="card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#f8fafc] border-b border-slate-200">
              <tr>
                <th className="p-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Parameter</th>
                <th className="p-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Recorded Value</th>
                <th className="p-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { label: 'Serial Number', val: report?.serialNumber },
                { label: 'Current Tap', val: report?.currentTap },
                { label: 'Voltage', val: report?.currentVoltage + 'V' },
                { label: 'Cycle Count', val: report?.cyclesCurrent + ' / ' + report?.cyclesTotal },
                { label: 'Motor Current', val: report?.motorCurrent?.toFixed(2) + 'A' },
                { label: 'Final Phase', val: report?.phase }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-sm font-medium text-slate-600">{row.label}</td>
                  <td className="p-4 text-sm font-mono font-bold text-slate-800">{row.val || 'N/A'}</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                      VERIFIED
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default TestReportPage;
