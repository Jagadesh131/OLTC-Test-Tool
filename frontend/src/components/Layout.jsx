import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const [openSection, setOpenSection] = useState('oltc');

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    window.location.href = '/login';
  };

  return (
    <div className="App">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <img 
            src="/logo.png" 
            alt="Logo" 
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <h2 className="text-slate-800 font-bold text-center text-xl mt-4 tracking-tighter">OLTC TESTER</h2>
        </div>

        <nav className="mt-8">
          <div 
            className={`sidebar-item border-y border-black/5 py-4 ${openSection === 'oltc' ? 'bg-white/20' : ''}`}
            onClick={() => setOpenSection(openSection === 'oltc' ? '' : 'oltc')}
          >
            <span>OLTC Test</span> <ChevronDown size={14} className={openSection === 'oltc' ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </div>
          {openSection === 'oltc' && (
            <div className="bg-black/5 text-xs">
              <div 
                className="pl-8 py-3 cursor-pointer hover:bg-black/5"
                onClick={() => navigate('/test')}
              >
                Dashboard View
              </div>
            </div>
          )}

          <div 
            className={`sidebar-item border-b border-black/5 py-4 ${openSection === 'report' ? 'bg-white/20' : ''}`}
            onClick={() => setOpenSection(openSection === 'report' ? '' : 'report')}
          >
            <span>Manual Report Entry</span> <ChevronDown size={14} className={openSection === 'report' ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </div>
          {openSection === 'report' && (
            <div className="bg-black/5 text-xs">
              <div 
                className="pl-8 py-3 cursor-pointer hover:bg-black/5"
                onClick={() => navigate('/report')}
              >
                Report Input
              </div>
            </div>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <button 
            onClick={handleLogout}
            className="bg-blue-600 text-white px-6 py-1.5 rounded-md text-xs font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            LOGOUT <LogOut size={14} />
          </button>
        </header>

        <section className="page-container">
          {children}
        </section>
      </main>
    </div>
  );
};

export default Layout;
