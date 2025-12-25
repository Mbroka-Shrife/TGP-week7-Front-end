import { useEffect, useState } from 'react';
import { taskService } from '../../api/taskService';

const Analytics = () => {
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, high_priority: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await taskService.getDashboardStats();
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);
  const completionPercentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-pulse text-green-600 font-bold">Loading Analytics...</div>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-700" dir="ltr">
      {/* Upper Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-[#4c5602] tracking-tight">Dashboard</h1>
          <p className="text-[#549238]  mt-4 font-bold">Performance and task overview</p>
        </div>
       
      </div>

      {/* Stats Cards - Clean Design (No Boxes around icons) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
        <StatCard title="Total Tasks" value={stats.total}  />
        <StatCard title="Completed" value={stats.completed}  />
        <StatCard title="In Progress" value={stats.pending} />
        <StatCard title="High Priority" value={stats.high_priority}  />
      </div>

      {/* Progress Bar Section - Fixed Logic */}
      <div className="bg-[#fafde1] p-10 rounded-[3rem] border border-[#498428] shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="font-black text-[#3d6c21] text-2xl">Completion Progress</h3>
            <p className="text-[#549238] text-sm mt-1">Real-time status of your goals</p>
          </div>
          <div className="text-5xl font-black text-[#3d6c21] italic">
            {completionPercentage}%
          </div>
        </div>

        <div className="relative">
          {/* Main Track */}
          <div className="w-full h-5 rounded-full overflow-hidden shadow-inner">
            {/* Active Progress */}
            <div 
              className="bg-gradient-to-r from-green-400 to-green-600 h-full rounded-full transition-all duration-1000 ease-in-out"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          
          {/* Labels under the bar */}
          <div className="flex justify-between mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest px-2">
            <span className={completionPercentage >= 0 ? "text-[#3d6c21]" : ""}>Start Journey</span>
            <span className={completionPercentage >= 50 ? "text-[#3d6c21]" : ""}>Keep it up!</span>
            <span className={completionPercentage === 100 ? "text-[#3d6c21]" : ""}>Fully Finished</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component for Clean Stat Cards
const StatCard = ({ title, value, icon }: any) => (
  <div className="group bg-[#fafde1] p-8 rounded-[2.5rem] border border-[#498428] shadow-sm hover:shadow-xl hover:translate-y-[-8px] transition-all duration-500">
    <div className="flex flex-col gap-4">
      <div className="text-4xl transition-transform group-hover:scale-125 duration-300">
        {icon}
      </div>
      <div>
        <p className="text-[#498428] text-[10px] font-black uppercase tracking-[0.15em] mb-1">{title}</p>
        <h2 className="text-4xl font-black text-[#3d6c21]">{value}</h2>
      </div>
    </div>
  </div>
);

export default Analytics;