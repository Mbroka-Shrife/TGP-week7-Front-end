import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskService } from '../../api/taskService';

const ShowAllTask = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all'); 
  const [filterStatus, setFilterStatus] = useState('all'); 

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<any>({});

  const fetchAllTasks = async () => {
    try {
      setLoading(true);
      const response = await taskService.getAllTasks();
      
      const incomingData = response.data?.tasks || response.data?.data || response.data || [];
      
      setTasks(Array.isArray(incomingData) ? incomingData : []);
      
    } catch (error) {
      console.error("Fetch Error:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchAllTasks(); 
  }, []);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    
    const matchesStatus = filterStatus === 'all' ? true : 
                          filterStatus === 'completed' ? task.is_completed : !task.is_completed;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure?")) {
      try {
        await taskService.deleteTask(id);
        setTasks(tasks.filter(t => t.id !== id));
      } catch (error) { alert("Delete failed"); }
    }
  };

  const handleUpdate = async (id: number) => {
    try {
      await taskService.updateTask(id, editForm);
      setEditingId(null);
      fetchAllTasks();
    } catch (error) { alert("Update failed"); }
  };

  const handleToggle = async (id: number) => {
    try {
      await taskService.toggleTask(id);
      fetchAllTasks();
    } catch (error) { console.error(error); }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500" dir="ltr">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-green-50 pb-6">
        <div>
          <h1 className="text-3xl font-black text-[#4c5602] tracking-tight"> All Tasks</h1>
          <p className="text-[#549238] mt-3 font-bold">Global view of all your responsibilities</p>
        </div>
        <button 
          onClick={() => navigate('/dashboard/lists')} 
          className="bg-white text-[#4c5602] px-6 py-2 rounded-2xl font-bold border border-green-100 hover:bg-[#b7f5ac] transition-all shadow-sm"
        >
          ← Back to List
        </button>
      </div>

      {/* Filter Section - Modern Green Styling */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#fafde1] p-6 rounded-3xl border border-[#4c5602] shadow-sm">
        <div className="relative">
          <input 
            type="text"placeholder="Search tasks..." 
            className="w-full p-3 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602] transition-all pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-3 top-3.5 opacity-30"></span>
        </div>
        
        <select 
          className="p-3 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602] font-bold text-slate-600"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority </option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <select 
          className="p-3 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602] font-bold text-slate-600"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Task Grid/List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div key={task.id} className="group bg-[#fafde1] border border-[#4c5602] p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
              {editingId === task.id ? (
                /* Edit Mode */
                  <div className="space-y-4 animate-in zoom-in-95 duration-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1">
           
            <input 
              className="w-full p-3 bg-white border-2 border-[#4c5602] rounded-2xl font-bold outline-none focus:border-green-400" 
              value={editForm.title || ''} 
              onChange={(e) => setEditForm({...editForm, title: e.target.value})} 
            />
          </div>
          <div className="space-y-1">
        
            <input 
              type="date"
              className="w-full p-3 bg-white border-2 border-[#4c5602] rounded-2xl font-bold outline-none focus:border-green-400" 
              value={editForm.due_date || ''} 
              onChange={(e) => setEditForm({...editForm, due_date: e.target.value})} 
            />
          </div>
        </div>

        <div className="space-y-1">
       
          <textarea 
            className="w-full p-3 bg-white border-2 border-[#4c5602] rounded-2xl outline-none focus:border-green-400 min-h-[80px]" 
            value={editForm.description || ''} 
            onChange={(e) => setEditForm({...editForm, description: e.target.value})}
          />
        </div>

        <div className="space-y-1">
          <select 
            className="w-full p-3 bg-white border-2 border-[#4c5602] rounded-2xl font-bold outline-none focus:border-green-400"
            value={editForm.priority || 'medium'}
            onChange={(e) => setEditForm({...editForm, priority: e.target.value})}
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        <div className="flex gap-2 pt-2">
          <button 
            onClick={() => handleUpdate(task.id)} 
            className="flex-1 bg-gradient-to-r from-[#498428] to-[#80B155] text-white py-3 rounded-2xl font-black shadow-lg shadow-green-100 hover:bg-green-700 transition-all"
          >
            Save Changes
          </button>
          <button 
            onClick={() => setEditingId(null)} 
            className="flex-1 bg-slate-100 text-slate-500 py-3 rounded-2xl font-black hover:bg-slate-200 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
              ) : (
                /* View Mode */
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <input 
                      type="checkbox" 
                      checked={!!task.is_completed} 
                      onChange={() => handleToggle(task.id)} 
                      className="w-6 h-6 mt-1 accent-green-600 cursor-pointer rounded-full" 
                    />
                    <div>
                      <h3 className={`text-lg font-bold transition-all ${task.is_completed ? 'line-through text-[#4c5602]' : 'text-[#4c5602]'}`}>
                        {task.title}
                      </h3>
                      <p className="text-slate-400 text-sm mt-1">{task.description || "No description provided"}</p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${
                          task.priority === 'high' ? 'bg-red-50 text-red-500' : 
                          task.priority === 'medium' ? 'bg-orange-50 text-orange-500' : 
                          'bg-green-50 text-green-600'}`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] font-bold text-slate-300 italic">
                          {task.due_date || 'No deadline'}  List: {task.todolist?.title || 'General'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => { setEditingId(task.id); setEditForm(task); }} className="text-blue-500 font-bold text-sm">Edit</button>
                    <button onClick={() => handleDelete(task.id)} className="text-red-400 font-bold text-sm">Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-[#fafde1] rounded-[2.5rem] border-2 border-dashed border-[#4c5602] text-slate-400">
             No tasks found matching your filters. 
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowAllTask;