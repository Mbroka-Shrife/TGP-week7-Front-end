import React, { useEffect, useState } from 'react';
import { userService } from '../../api/userService';

const Profile = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  useEffect(() => {
    userService.getProfile().then(res => {
      const user = (res.data as any).user || (res.data as any);
      setFormData(prev => ({ ...prev, name: user.name || '', email: user.email || '' }));
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });
    try {
      await userService.updateProfile(formData);
      setStatus({ type: 'success', msg: 'Profile updated successfully' });
    } catch (err) {
      setStatus({ type: 'error', msg: 'Update failed, please try again' });
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen w-full bg-[#fafde1] flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-1000" dir="ltr">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Visual/Text */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
          <div className="inline-block p-3 bg-green-100/50 rounded-2xl text-[#4c5602] mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#4c5602] leading-tight">
            Personal <br />
            <span className="text-green-600">Information</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
            Customize your presence and keep your security settings up to date with our streamlined profile manager.
          </p>
        </div>

        {/* Right Side: Elegant Form Card */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-[#4c5602] p-8 md:p-12 transition-all">
            
            {status.msg && (
              <div className={`mb-8 p-4 rounded-2xl text-center text-sm font-bold animate-in slide-in-from-top-4 ${
                status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
              }`}>
                {status.msg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Input Group: Name */}
              <div className="space-y-2">
                <label className="text-xs font-black text-[#4c5602] uppercase tracking-widest ml-1">Your Identity</label>
                <div className="relative">
                  <input 
                    className="w-full p-4 bg-[#e2ffdb] border border-transparent focus:border-[#c0ffa2] focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700 text-lg shadow-inner" 
                    placeholder="Full Name"
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    required
                  />
                </div>
              </div>

              {/* Input Group: Email */}
              <div className="space-y-2">
                <label className="text-xs font-black text-[#4c5602] uppercase tracking-widest ml-1">Contact Reach</label><input 
                  className="w-full p-4 bg-[#e2ffdb] border border-transparent focus:border-[#c0ffa2] focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700 text-lg shadow-inner" 
                  type="email" 
                  placeholder="Email Address"
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                  required
                />
              </div>

              {/* Input Group: Password */}
              <div className="space-y-2">
                <label className="text-xs font-black text-[#4c5602] uppercase tracking-widest ml-1">Security Update</label>
                <input 
                  className="w-full p-4 bg-[#e2ffdb] border border-transparent focus:[#c0ffa2] focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700 text-lg shadow-inner" 
                  type="password" 
                  placeholder="New Password (optional)"
                  onChange={e => setFormData({...formData, password: e.target.value})} 
                />
              </div>

              {/* Elegant Submit Button */}
              <div className="pt-4">
                <button 
                  disabled={loading} 
                  className="group relative w-full bg-gradient-to-r from-[#498428] to-[#80B155] text-white py-5 rounded-2xl font-black shadow-2xl  transition-all duration-300 transform hover:-translate-y-1 active:scale-95 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Processing...' : 'Save Profile Changes'}
                  </span>
                  
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;