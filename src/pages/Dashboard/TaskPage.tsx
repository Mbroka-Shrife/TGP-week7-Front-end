import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { taskService } from '../../api/taskService';

const TasksPage = () => {
  const { listId } = useParams();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<any[]>([]);
  const [listName, setListName] = useState('Tasks');
  const [loading, setLoading] = useState(true);

  const [newTask, setNewTask] = useState({ 
    title: '', 
    description: '', 
    priority: 'medium', 
    due_date: '' 
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    due_date: ''
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      if (!listId) return;
      const response = await taskService.getTasksByList(listId);
      
      if (response.data) {
        const incomingTasks = response.data.tasks || response.data.data || [];
        setTasks(Array.isArray(incomingTasks) ? incomingTasks : []);
        setListName(response.data.list_name || 'Tasks');
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, [listId]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    try {
      await taskService.addTask(listId!, newTask);
      setNewTask({ title: '', description: '', priority: 'medium', due_date: '' });
      fetchTasks();
    } catch (error) { alert("Error adding task"); }
  };

  const handleUpdate = async (id: number) => {
    try {
      await taskService.updateTask(id, editForm);
      setEditingId(null);
      fetchTasks();
    } catch (error) { alert("Error updating task"); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure?")) {
      try {
        await taskService.deleteTask(id);
        fetchTasks();
      } catch (error) { alert("Error deleting task"); }
    }
  };

  const handleToggle = async (id: number) => {
    try {
      await taskService.toggleTask(id);
      fetchTasks();
    } catch (error) { console.error(error); }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500" dir="ltr">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#4c5602] pb-6">
        <div>
          <h1 className="text-3xl font-black text-[#4c5602] tracking-tight">
            List: <span className="text-[#68730f]">{listName}</span>
          </h1>
        </div>
        <button onClick={() => navigate('/dashboard/lists')} className="bg-white text-[#4c5602] px-5 py-2 rounded-xl border border-[#4c5602] hover:bg-[#b7f5ac] font-bold transition-all">
          ← Back
        </button>
      </div>

      {/* Add New Task Form */}
      <form onSubmit={handleAddTask} className="bg-[#fafde1] p-6 rounded-[2rem] border border-[#4c5602] shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <input className="md:col-span-6 p-4 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602] font-bold" placeholder="Task title..." value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} required />
          <input type="date" className="md:col-span-3 p-4 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602] font-bold text-sm" value={newTask.due_date} onChange={(e) => setNewTask({...newTask, due_date: e.target.value})} />
          <select className="md:col-span-3 p-4 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602] font-bold text-sm" value={newTask.priority} onChange={(e) => setNewTask({...newTask, priority: e.target.value})}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>
        <textarea className="w-full p-4 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#4c5602]" placeholder="Description (optional)" value={newTask.description} onChange={(e) => setNewTask({...newTask, description: e.target.value})} />
        <button type="submit" className="w-full bg-gradient-to-r from-[#498428] to-[#80B155] text-white font-black py-4 rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all">Create Task +</button>
      </form>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="group bg-[#fafde1] border border-[#4c5602] p-6 rounded-3xl shadow-sm hover:shadow-md transition-all">
            {editingId === task.id ? (
              <div className="space-y-4 animate-in slide-in-from-top-2">
                <input className="w-full p-3 bg-white rounded-xl font-bold" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} />
                <textarea className="w-full p-3 bg-white rounded-xl" value={editForm.description} onChange={(e) => setEditForm({...editForm, description: e.target.value})} />
                <div className="grid grid-cols-2 gap-3">
                  <input type="date" className="p-3 bg-white rounded-xl text-sm font-bold" value={editForm.due_date} onChange={(e) => setEditForm({...editForm, due_date: e.target.value})} />
                  <select className="p-3 bg-white rounded-xl text-sm font-bold" value={editForm.priority} onChange={(e) => setEditForm({...editForm, priority: e.target.value})}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(task.id)} className="flex-1 bg-gradient-to-r from-[#498428] to-[#80B155] text-white py-2 rounded-xl font-bold">Save Changes</button>
                  <button onClick={() => setEditingId(null)} className="flex-1 bg-slate-100 text-slate-500 py-2 rounded-xl font-bold">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <input type="checkbox" checked={!!task.is_completed} onChange={() => handleToggle(task.id)} className="w-6 h-6 mt-1 accent-green-600 cursor-pointer" />
                  <div>
                    <h3 className={`text-lg font-bold ${task.is_completed ? 'line-through text-slate-300' : 'text-[#4c5602]'}`}>{task.title}</h3>
                    <p className="text-slate-400 text-sm">{task.description || "No description"}</p>
                    <div className="flex gap-3 mt-2">
                      <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${task.priority === 'high' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>{task.priority}</span>
                      <span className="text-[10px] font-bold text-slate-300">{task.due_date || 'No deadline'}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { 
                    setEditingId(task.id); 
                    setEditForm({ title: task.title, description: task.description || '', priority: task.priority, due_date: task.due_date || '' }); 
                  }} className="text-blue-500 font-bold text-sm hover:underline">Edit</button>
                  <button onClick={() => handleDelete(task.id)} className="text-red-400 font-bold text-sm hover:underline">Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;