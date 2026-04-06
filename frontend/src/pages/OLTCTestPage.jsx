import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { ChevronDown, Play, Save, Activity } from 'lucide-react';

const StatusBlock = ({ label, active }) => (
  <div className={`status-block ${active ? 'active' : ''}`}>
    {label}
  </div>
);

const OLTCTestPage = () => {
  const [status, setStatus] = useState({
    currentTap: 9,
    serialNumber: '1',
    maSignal1: 0,
    maSignal2: 0,
    tpSignal1: 0,
    tpSignal2: 0,
    directive: '9 -> 0',
    oltcVariant: '1-9b-17',
    cyclesCurrent: 0,
    cyclesTotal: 3,
    operationsCurrent: 0,
    operationsTotal: 96,
    testingCycleType: 'Short',
    currentVoltage: 0,
    motorCurrent: 0,
    tapChangeInProgress: 0,
    tapChangeDelay1: 1,
    tapChangeDelay2: 1,
    local1: 1,
    remote1: 1,
    local2: 1,
    remote2: 1,
    powerSupply415VHealthy: 1,
    interlockingCircuitHealthy: 1,
    proximitySwitchHealthy: 1,
    tapChangerHealth: 1,
    handCrackSwitch: 1,
    oldTan: 1,
    evenTan: 1,
    oldTanIndication: 1,
    powerSupply415VState: 1,
    mode: 'MANUAL',
    phase: 'READY'
  });

  const [form, setForm] = useState({
    serialNo: '1',
    inspectorName: 'Admin',
    indicationInput: 'Resistance',
    endLimits: '17',
    struckIndications: '0',
    cycle: 'Standard',
    type: 'Select Variant'
  });

  const [testType, setTestType] = useState('Automatic');

  useEffect(() => {
    const interval = setInterval(fetchStatus, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/oltc/status');
      const data = await res.json();
      setStatus(prev => ({ ...prev, ...data }));
    } catch (err) {
      console.error('Fetch failed', err);
    }
  };

  const handleStart = async () => {
    try {
      await fetch('/api/oltc/start-auto-test', { method: 'POST' });
    } catch (err) {
      console.error('Start failed', err);
    }
  };

  const handleConfigSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/oltc/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      alert('Configuration Updated');
    } catch (err) {
      console.error('Config failed', err);
    }
  };

  return (
    <Layout>
      <div className="max-w-[1300px] mx-auto space-y-8">
        
        {/* 1. Configuration Form (Top Section) */}
        <div className="card">
          <h2 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
             <Activity className="text-blue-600" size={20} /> OLTC DRIVE MECHANISM AUTOMATED TEST
          </h2>
          <form onSubmit={handleConfigSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase w-32 shrink-0">Serial No:</label>
              <input 
                className="industrial-input h-10" 
                value={form.serialNo}
                onChange={e => setForm({...form, serialNo: e.target.value})}
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase w-32 shrink-0">Inspector Name:</label>
              <input 
                className="industrial-input h-10" 
                value={form.inspectorName}
                onChange={e => setForm({...form, inspectorName: e.target.value})}
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase w-32 shrink-0">Indication Input:</label>
              <select 
                className="industrial-input h-10 bg-white" 
                value={form.indicationInput}
                onChange={e => setForm({...form, indicationInput: e.target.value})}
              >
                <option>Resistance</option><option>mA Signal</option>
              </select>
            </div>
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase w-32 shrink-0">No. of End Limits:</label>
              <input 
                className="industrial-input h-10" 
                value={form.endLimits}
                onChange={e => setForm({...form, endLimits: e.target.value})}
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase w-32 shrink-0">Testing Cycle:</label>
              <select 
                className="industrial-input h-10 bg-white" 
                value={form.cycle}
                onChange={e => setForm({...form, cycle: e.target.value})}
              >
                <option>Standard</option><option>Short</option><option>Long</option>
              </select>
            </div>
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase w-32 shrink-0">Test Type:</label>
              <select 
                className="industrial-input h-10 bg-white" 
                value={form.type}
                onChange={e => setForm({...form, type: e.target.value})}
              >
                <option>Select Variant</option><option>Standard-V1</option>
              </select>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="bg-slate-800 text-white px-6 py-2 rounded text-xs font-bold hover:bg-slate-700 transition-all flex items-center gap-2">
                <Save size={14} /> UPDATE CONFIG
              </button>
            </div>
          </form>
        </div>

        <hr className="border-slate-200" />

        {/* 2. Telemetry Card */}
        <div className="card bg-[#f8fafc]">
          <div className="telemetry-grid">
            <div className="space-y-4">
              <div className="telemetry-item"><span className="telemetry-label">tap Position:</span><span className="telemetry-value text-xl">{status.currentTap}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">direction:</span><span className="telemetry-value text-blue-600 font-bold">{status.directive}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">cycles:</span><span className="telemetry-value">{status.cyclesCurrent} / {status.cyclesTotal}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">operations:</span><span className="telemetry-value">{status.operationsCurrent} / {status.operationsTotal}</span></div>
            </div>
            <div className="space-y-4">
              <div className="telemetry-item"><span className="telemetry-label">serial Number:</span><span className="telemetry-value">{status.serialNumber}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">oltc Variant:</span><span className="telemetry-value">{status.oltcVariant}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">testing Voltage:</span><span className="telemetry-value text-xl text-blue-600">{status.currentVoltage}V</span></div>
              <div className="telemetry-item"><span className="telemetry-label">testing Cycle:</span><span className="telemetry-value">{status.testingCycleType}</span></div>
            </div>
            <div className="space-y-3">
              <div className="telemetry-item"><span className="telemetry-label">ma Signal1:</span><span className="telemetry-value">{status.maSignal1}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">ma Signal2:</span><span className="telemetry-value">{status.maSignal2}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">motor Current:</span><span className="telemetry-value text-red-600">{status.motorCurrent.toFixed(2)}A</span></div>
              <div className="telemetry-item"><span className="telemetry-label">tp Signal1:</span><span className="telemetry-value">{status.tpSignal1}</span></div>
              <div className="telemetry-item"><span className="telemetry-label">tp Signal2:</span><span className="telemetry-value">{status.tpSignal2}</span></div>
            </div>
          </div>
        </div>

        {/* 3. Control & Status Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-700">Test Mode</span>
              <select className="industrial-input w-48 bg-white" value={testType} onChange={e => setTestType(e.target.value)}>
                <option>Automatic</option><option>Manual</option>
              </select>
            </div>
            <button onClick={handleStart} className="industrial-btn px-16 py-3 shadow-xl shadow-blue-500/30 flex items-center gap-2 text-sm italic">
               <Play size={18} fill="currentColor" /> START SEQUENCE
            </button>
          </div>

          <div className="status-block-grid">
            <StatusBlock label="Upper Limit Reached - 1" active={status.currentTap >= 17} />
            <StatusBlock label="Upper Limit Reached - 2" active={false} />
            <StatusBlock label="Lower Limit Reached - 1" active={status.currentTap <= 1} />
            <StatusBlock label="Lower Limit Reached - 2" active={false} />
            <StatusBlock label="MPR Trip - 1" active={status.phase === 'TRIPPED'} />
            <StatusBlock label="MPR Trip - 2" active={false} />
          </div>

          <div className="status-block-grid">
            <StatusBlock label="Tap Change in Progress - 1" active={status.tapChangeInProgress === 1} />
            <StatusBlock label="Tap Change in Progress - 2" active={false} />
            <StatusBlock label="Tap Change delay - 1" active={status.tapChangeDelay1 === 1} />
            <StatusBlock label="Tap Change delay - 2" active={status.tapChangeDelay2 === 1} />
            <StatusBlock label="Local - 1" active={status.local1 === 1} />
            <StatusBlock label="Remote - 1" active={status.remote1 === 1} />
          </div>

          <div className="status-block-grid">
            <StatusBlock label="SPP" active={true} />
            <StatusBlock label="Local - 2" active={status.local2 === 1} />
            <StatusBlock label="Remote - 2" active={status.remote2 === 1} />
            <StatusBlock label="Power Supply 415V Healthy - 1" active={status.powerSupply415VHealthy === 1} />
            <StatusBlock label="Interlocking Circuit Healthy" active={status.interlockingCircuitHealthy === 1} />
            <StatusBlock label="Proximity Switch Healthy" active={status.proximitySwitchHealthy === 1} />
          </div>

          <div className="status-block-grid">
            <StatusBlock label="Tap Changer Health" active={status.tapChangerHealth === 1} />
            <StatusBlock label="Hand Crank Switch" active={status.handCrackSwitch === 1} />
            <StatusBlock label="Old Tan" active={status.oldTan === 1} />
            <StatusBlock label="Even Tan" active={status.evenTan === 1} />
            <StatusBlock label="Old Tan Indication" active={status.oldTanIndication === 1} />
            <StatusBlock label="Power Supply 415V" active={status.powerSupply415VState === 1} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OLTCTestPage;
