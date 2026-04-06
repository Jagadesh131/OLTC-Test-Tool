import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Settings, FileText, LogOut, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: '/config', name: 'Test Config', icon: Settings },
    { path: '/test', name: 'OLTC Test', icon: Activity },
    { path: '/report', name: 'Test Report', icon: FileText },
  ];

  if (location.pathname === '/login') return null;

  return (
    <nav className="glass-card mt-4 mx-4 p-2 flex items-center justify-between px-6 sticky top-4 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Activity size={20} className="text-slate-900" />
        </div>
        <span className="font-bold text-lg tracking-tight glow-text-primary">OLTC <span className="text-cyan-500">PRO</span></span>
      </div>

      <div className="flex items-center gap-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-semibold">{item.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </div>

      <button 
        onClick={onLogout}
        className="text-slate-400 hover:text-red-400 flex items-center gap-2 transition-colors bg-transparent border-none cursor-pointer"
      >
        <LogOut size={18} />
        <span className="text-sm font-semibold">Logout</span>
      </button>
    </nav>
  );
};

export default Navbar;
