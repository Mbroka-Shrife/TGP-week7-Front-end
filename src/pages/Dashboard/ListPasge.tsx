import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listService } from '../../api/listService';

interface List {
  id: number;
  title: string;
  description: string | null;
}

const ListsPage = () => {
  const navigate = useNavigate();
  const [lists, setLists] = useState<List[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [editingDesc, setEditingDesc] = useState('');

  const fetchLists = async () => {
    try {
      setLoading(true);
      const response = await listService.getAllLists();
      const incomingData = response.data?.data || response.data?.lists || [];
      setLists(Array.isArray(incomingData) ? incomingData : []);
    } catch (error) {
      console.error("Error fetching lists:", error);
      setLists([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLists();
  }, []);

  const filteredLists = lists.filter(list => 
    list.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (list.description && list.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddList = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      await listService.createList({ title: newTitle, description: newDesc });
      setNewTitle('');
      setNewDesc('');
      fetchLists();
    } catch (error) { alert("Failed to add list"); }
  };

  const handleUpdate = async (id: number) => {
    try {
      await listService.updateList(id, { title: editingTitle, description: editingDesc });
      setEditingId(null);
      fetchLists();
    } catch (error) { alert("Update failed"); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this list?")) {
      try {
        await listService.deleteList(id);
        setLists(prev => prev.filter(item => item.id !== id));
      } catch (error) { alert("Delete failed"); }
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500" dir="ltr">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-green-100 pb-6">
         <div>
            <h1 className="text-3xl font-black text-[#4c5602] tracking-tight">Manage Lists</h1>
            <p className="text-[#549238] mt-3 font-bold">Organize your tasks into categories</p>
         </div>
         <span className="bg-[#e2f4a4] text-[#4c5602] px-4 py-1 rounded-full text-xs font-black uppercase">
            Total Lists: {lists.length}
         </span>
      </header>

      {/* Search Bar */}
      <div className="relative group">
        <input 
          type="text"
          placeholder="Search by name or description..."
          className="w-full p-4 pl-12 bg-[#fafde1] border border-green-50 rounded-[1.5rem] shadow-sm focus:ring-2 focus:ring-[#498428] outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="absolute left-4 top-4 grayscale group-focus-within:grayscale-0 transition-all"></span>
      </div>
      {/* Add List Section */}
      <section className="bg-[#fafde1] p-6 rounded-[2rem] border border-green-50 shadow-sm transition-all hover:shadow-md">
        <form onSubmit={handleAddList} className="space-y-4">
          <input
            type="text" 
            placeholder="New list title..."
            className="w-full p-4 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#498428] font-bold"
            value={newTitle} 
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <textarea
            placeholder="Add a short description (optional)..."
            className="w-full p-4 bg-white border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#498428]"
            value={newDesc} 
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button type="submit" className="w-full bg-gradient-to-r from-[#498428] to-[#80B155] text-white font-black py-4 rounded-2xl hover: transition-all shadow-lg shadow-green-100 transform active:scale-[0.98]">
            Create List 
          </button>
        </form>
      </section>

      {/* Lists Grid */}
      {filteredLists.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLists.map((list) => (
            <div key={list.id} className="group bg-[#fafde1] rounded-[2rem] border border-[#498428] p-6 relative hover:shadow-xl transition-all duration-300">
              {editingId === list.id ? (
                <div className="space-y-3 animate-in slide-in-from-top-2">
                  <input className="w-full p-3 bg-white border-none rounded-xl font-bold" value={editingTitle} onChange={(e) => setEditingTitle(e.target.value)} />
                  <textarea className="w-full p-3 bg-white border-none rounded-xl" value={editingDesc} onChange={(e) => setEditingDesc(e.target.value)} />
                  <div className="flex gap-2">
                    <button onClick={() => handleUpdate(list.id)} className="flex-1 bg-gradient-to-r from-[#498428] to-[#80B155] text-white py-2 rounded-xl font-bold">Save</button>
                    <button onClick={() => setEditingId(null)} className="flex-1 bg-slate-100 text-slate-500 py-2 rounded-xl font-bold">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center mb-4">
                    
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditingId(list.id); setEditingTitle(list.title); setEditingDesc(list.description || ''); }} className="p-2 hover:bg-blue-50 text-blue-500 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => handleDelete(list.id)} className="p-2 hover:bg-red-50 text-red-400 rounded-lg transition-colors">Delete</button>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-black text-[#4c5602] mb-2 group-hover:text-green-600 transition-colors">{list.title}</h3>
                  <p className="text-[#4c5602] text-sm mb-8 flex-grow leading-relaxed">
                    {list.description || "No description provided for this collection."} 
                  </p>
                  <button 
                    onClick={() => navigate(`/dashboard/lists/${list.id}/tasks`)}
                    className="w-full py-3 bg-gradient-to-r from-[#498428] to-[#80B155] text-white rounded-2xl font-black hover: transition-all"
                  >View Tasks →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-green-100">
            <p className="text-slate-400 font-bold">No lists match your search.</p>
            <button onClick={() => setSearchTerm('')} className="text-green-600 mt-2 text-sm font-bold underline">Show all lists</button>
        </div>
      )}
    </div>
  );
};

export default ListsPage;