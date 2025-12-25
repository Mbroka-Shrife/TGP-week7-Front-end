import { useEffect, useState } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { authService } from '../../api/authService';
import { userService } from '../../api/userService';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    userService.getProfile()
      .then(res => setUser(res.data.user))
      .catch(() => navigate('/login'));
  }, [navigate]);

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to logout?")) {
      try { await authService.logout(); } catch (e) {}
      localStorage.clear();
      navigate('/login');
    }
  };

  // إعداد الواجهة لتكون من اليسار إلى اليمين (LTR)
  return (
    <div className="min-h-screen flex bg-[#F0F4F2] text-slate-800 font-sans" dir="ltr">
      
      {/* Sidebar - Left Side */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#e2f4a4] border-r border-green-100 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static lg:inset-0`
      }>
        <div className="h-20 flex items-center px-8 border-b border-[#507a37]">
          <span className="text-2xl font-black text-green-600 tracking-tighter">TASK-TO-DO</span>
        </div>

        <nav className="p-4 space-y-2">
          <NavItem to="/dashboard/analytics" label="Dashboard"  active={location.pathname === '/dashboard/analytics'} />
          <NavItem to="/dashboard/lists" label="My Lists"  active={location.pathname === '/dashboard/lists'} />
          <NavItem to="/dashboard/tasks" label="Daily Tasks"  active={location.pathname === '/dashboard/tasks'} />
          <NavItem to="/dashboard/profile" label="Profile Settings" active={location.pathname === '/dashboard/profile'} />
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-green-50">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl font-semibold transition-all">
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <header className="h-20 bg-[#e2f4a4] border-b border-green-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-green-600 bg-green-50 rounded-lg">
              {isSidebarOpen ? '✕' : '☰'}
            </button>
            <h2 className="text-slate-600 font-bold text-lg hidden md:block">Welcome back!</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-none">{user?.name || 'User'}</p>
              <span className="text-[10px] text-green-500 font-bold">Online</span>
            </div>
            {/* Avatar - Round Icon */}
            <div 
              className="w-12 h-12 rounded-full bg-green-500 border-2 border-y-teal-50 shadow-md flex items-center justify-center text-white font-black cursor-pointer overflow-hidden hover:scale-105 transition-transform"
              onClick={() => navigate('/dashboard/profile')}
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>{/* Mobile Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-green-900/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}
    </div>
  );
};

const NavItem = ({ to, label, icon, active }: any) => (
  <Link 
    to={to} 
    className={
      `flex items-center gap-4 px-4 py-3 rounded-xl transition-all
      ${active 
        ? 'bg-gradient-to-r from-[#6cae45] to-[#9ed66d] text-white shadow-lg shadow-green-200' 
        : 'text-slate-500 hover:bg-[#e3fccd] hover:text-green-600'}`
    }
  >
    <span className="text-xl">{icon}</span>
    <span className="font-bold text-sm">{label}</span>
  </Link>
);

export default DashboardLayout;