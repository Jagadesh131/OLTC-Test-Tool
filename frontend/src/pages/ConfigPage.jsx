import { useState } from 'react';
import Layout from '../components/Layout';

const ConfigPage = () => {
  const [form, setForm] = useState({
    serialNo: '',
    inspectorName: '',
    indicationInput: 'Resistance',
    endLimits: '',
    struckIndications: '',
    cycle: 'Standard',
    type: 'Select Variant'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/oltc/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      alert('Configuration Submitted Successfully');
    } catch (err) {
      console.error('Submit failed', err);
    }
  };

  return (
    <Layout>
      <div className="max-w-[1000px] mx-auto text-center">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-wide mb-12">
          OLTC DRIVE MECHANISM AUTOMATED TEST
        </h1>

        <form onSubmit={handleSubmit} className="text-left space-y-12">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">Serial No:</label>
              <input 
                className="industrial-input h-12 shadow-sm"
                value={form.serialNo}
                onChange={e => setForm({...form, serialNo: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">Inspector Name:</label>
              <input 
                className="industrial-input h-12 shadow-sm"
                value={form.inspectorName}
                onChange={e => setForm({...form, inspectorName: e.target.value})}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">Tap Position Indication Input:</label>
              <select 
                className="industrial-input h-12 shadow-sm bg-white"
                value={form.indicationInput}
                onChange={e => setForm({...form, indicationInput: e.target.value})}
              >
                <option>Resistance</option>
                <option>mA Signal</option>
                <option>Digital</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">No. of End Limits:</label>
              <input 
                className="industrial-input h-12 shadow-sm"
                value={form.endLimits}
                onChange={e => setForm({...form, endLimits: e.target.value})}
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">No. of Tap Change in Progress/struck indications:</label>
              <input 
                className="industrial-input h-12 shadow-sm"
                value={form.struckIndications}
                onChange={e => setForm({...form, struckIndications: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">Testing Cycle:</label>
              <select 
                className="industrial-input h-12 shadow-sm bg-white"
                value={form.cycle}
                onChange={e => setForm({...form, cycle: e.target.value})}
              >
                <option>Standard</option>
                <option>Short</option>
                <option>Long</option>
              </select>
            </div>
          </div>

          {/* Row 4 */}
          <div className="space-y-2 max-w-md mx-auto text-center pt-8">
            <label className="text-sm font-medium text-slate-600">Test Type:</label>
            <select 
              className="industrial-input h-12 shadow-sm bg-white"
              value={form.type}
              onChange={e => setForm({...form, type: e.target.value})}
            >
              <option>Select Variant</option>
              <option>Type 1</option>
              <option>Type 2</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-12">
            <button type="submit" className="industrial-btn px-20 py-3 text-sm tracking-widest shadow-xl shadow-blue-500/20">
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default ConfigPage;
