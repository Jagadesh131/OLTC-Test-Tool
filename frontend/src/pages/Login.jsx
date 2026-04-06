import { useState } from 'react';
import { Activity, ShieldCheck } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      onLogin();
    } else {
      alert('Invalid Credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f7fa]">
      <div className="w-full max-w-md p-8 bg-white border border-slate-200 rounded-lg shadow-xl shadow-slate-200/50">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#b0a4ff] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#b0a4ff]/30">
            <Activity className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">OLTC TESTER</h1>
          <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-semibold flex items-center justify-center gap-1">
             <ShieldCheck size={14} /> Secure Protocol Access
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Operator ID</label>
            <input 
              className="industrial-input h-12"
              placeholder="e.g. admin"
              value={user}
              onChange={e => setUser(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Passkey</label>
            <input 
              type="password"
              className="industrial-input h-12"
              placeholder="••••••••"
              value={pass}
              onChange={e => setPass(e.target.value)}
            />
          </div>

          <button type="submit" className="industrial-btn w-full py-4 mt-4 text-sm tracking-widest shadow-lg shadow-blue-500/20">
            ENTER SYSTEM
          </button>
        </form>

        <p className="text-center text-[10px] text-slate-400 mt-10 uppercase tracking-[0.2em]">
          Industrial Automation v2.0 • Hardware Verified
        </p>
      </div>
    </div>
  );
};

export default Login;
